"""Extract every site visual from the 7 desktop mockups (+ the high-res hero art).

Pipeline
--------
1. take the crop box (mockup pixel coordinates, measured with zoom.py / analyze.py)
2. upscale with Lanczos to the target width, then a light unsharp mask so the
   upscaled photo does not look mushy
3. save as progressive JPEG q86 (or PNG for the transparent hero art), stepping
   quality/width down automatically if a file would exceed 300 KB
4. print a JSON report (used to fill docs/assets.md) and write a contact sheet
   to tools/assets/_work/contact.png for visual validation

Re-runnable:  python tools/assets/crop.py [--only secteurs] [--report]
"""
from __future__ import annotations

import argparse
import json
import sys
from dataclasses import dataclass, field
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))

from PIL import Image, ImageEnhance, ImageFilter  # noqa: E402

from lib_assets import (  # noqa: E402
    OUT_IMAGES, ROOT, WORK, apply_alpha, background_key, downscale_to_budget, edge_fade,
    ensure_dirs, open_hero, open_mockup, radial_vignette, resize_to, save_png,
)

BUDGET = 300 * 1024
JPEG_Q = 86


# --------------------------------------------------------------------------- specs
@dataclass
class Crop:
    out: str                      # path under public/images
    src: int                      # mockup number, 0 = high-res hero art
    box: tuple[int, int, int, int]  # crop box in source pixels
    width: int                    # final width in px
    note: str = ""                # what the box contains (for docs)
    kind: str = "photo"           # photo | hero
    sharpen: tuple[float, float] = (1.4, 70)   # radius, percent


SECTEURS = [
    Crop("secteurs/sante.jpg", 3, (34, 415, 158, 485), 720,
         "Infirmière en blouse avec tablette, couloir de soins"),
    Crop("secteurs/commerce-distribution.jpg", 3, (251, 415, 399, 498), 720,
         "Commerçant devant ses rayons, tablette et HUD e-commerce"),
    Crop("secteurs/restauration-hospitality.jpg", 3, (477, 415, 610, 490), 720,
         "Chef en cuisine, dressage d'une assiette, bokeh chaud"),
    Crop("secteurs/pme-entreprises.jpg", 3, (697, 415, 845, 498), 720,
         "Dirigeante de PME à son poste de travail"),
    Crop("secteurs/startups-scaleups.jpg", 3, (917, 415, 1065, 498), 720,
         "Fondateur de startup, fusée et écran de données en surimpression"),
]

SOLUTIONS = [
    Crop("solutions/smart-queue.jpg", 4, (73, 512, 287, 646), 800,
         "Borne Smart Queue dans un hall d'accueil, écran A012"),
    Crop("solutions/invoice-manager.jpg", 4, (341, 512, 555, 646), 800,
         "Portable affichant le tableau de bord Invoice Manager"),
    Crop("solutions/digital-restaurant.jpg", 4, (605, 512, 819, 646), 800,
         "Borne de commande Digital Restaurant en salle"),
    Crop("solutions/smart-transcription.jpg", 4, (865, 512, 1079, 646), 800,
         "Poste de travail avec transcription audio et ondes"),
]

REALISATIONS = [
    Crop("realisations/sante-digitalisation.jpg", 5, (94, 356, 284, 463), 800,
         "Soignante lisant une tablette dans un couloir d'hôpital, signalétique H"),
    Crop("realisations/gestion-file-attente.jpg", 5, (313, 385, 446, 460), 720,
         "File d'attente de patients devant le guichet"),
    Crop("realisations/commande-qr-restaurant.jpg", 5, (575, 356, 765, 463), 800,
         "Chevalet « Scannez pour commander » sur une table de restaurant"),
    Crop("realisations/factures-entreprises.jpg", 5, (834, 356, 1024, 463), 800,
         "Poste de travail affichant la gestion des factures"),
]

INSIGHTS = [
    Crop("insights/transformation-digitale.jpg", 1, (467, 1066, 568, 1123), 640,
         "Portrait et skyline nocturne (article transformation digitale)"),
    Crop("insights/ia-afrique.jpg", 1, (698, 1066, 799, 1123), 640,
         "Carte de l'Afrique en points dorés sur fond bleu nuit"),
    Crop("insights/cybersecurite.jpg", 1, (941, 1066, 1042, 1123), 640,
         "Cadenas lumineux et circuits (article cybersécurité)"),
]

APROPOS = [
    Crop("apropos/founder.jpg", 6, (40, 606, 207, 815), 640,
         "Portrait du fondateur, regard vers l'horizon, motif graphique"),
]

# hero: high-res art from media/image1.png (1672x941), cropped inside the copy so
# neither the navbar (y<70) nor the value-prop card (y>806) nor the headline
# (x<840) is inside the frame.
HERO_BOX = (850, 70, 1672, 808)
HERO_WIDTH = 960


# --------------------------------------------------------------------------- helpers
def sharpen_img(img: Image.Image, radius: float, percent: float) -> Image.Image:
    return img.filter(ImageFilter.UnsharpMask(radius=radius, percent=percent, threshold=2))


def build_photo(c: Crop) -> dict:
    src = open_mockup(c.src)
    region = src.crop(c.box)
    w = c.width
    h = max(1, round(region.height * w / region.width))
    up = resize_to(region, w)
    assert (up.width, up.height) == (w, h), (up.size, (w, h))
    up = sharpen_img(up, *c.sharpen)
    up = ImageEnhance.Color(up).enhance(1.04)
    up = ImageEnhance.Contrast(up).enhance(1.02)
    info = downscale_to_budget(up, ROOT / "public" / "images" / c.out,
                               budget=BUDGET, quality=JPEG_Q)
    info.update(src=c.src, box=list(c.box), note=c.note, ratio=round(w / h, 4))
    return info


def build_hero() -> dict:
    """Lift the « Afrique connectée » art off the mockup's white page background.

    The near-white page background is flood-keyed to transparency (interior
    highlights survive because the flood only walks through near-white pixels
    connected to the border), then the four edges get a smooth ramp plus a soft
    elliptical falloff, so the same PNG works on the light and the dark hero.
    """
    src = open_hero()
    region = src.crop(HERO_BOX)
    w, h = region.size
    alpha = background_key(region, thresh=0.085, blur=5.0)
    alpha *= edge_fade(w, h, left=50, top=30, right=40, bottom=40)
    alpha *= radial_vignette(w, h, cx=0.52, cy=0.5, rx=0.56, ry=0.58, start=0.80)
    art = apply_alpha(region, alpha)
    art = resize_to(art, HERO_WIDTH)
    path = OUT_IMAGES / "hero" / "africa-illustration.png"
    info = save_png(art, path, quantize=256)  # palette + per-entry alpha: < 300 KB
    info.update(src=0, box=list(HERO_BOX), note="Illustration « Afrique connectée » "
                "(continent en trame de points sur plateforme de verre, halo orange/violet, "
                "pictogrammes flottants), fond clair détouré + bord fondu")
    return info


def contact_sheet(items: list[tuple[str, Path]]) -> Path:
    from PIL import ImageDraw
    tile_w, tile_h, pad, label_h = 260, 170, 10, 16
    cols = 4
    rows = (len(items) + cols - 1) // cols
    sheet = Image.new("RGB", (cols * (tile_w + pad) + pad,
                              rows * (tile_h + label_h + pad) + pad), (245, 245, 247))
    d = ImageDraw.Draw(sheet)
    for i, (name, path) in enumerate(items):
        col, row = i % cols, i // cols
        x = pad + col * (tile_w + pad)
        y = pad + row * (tile_h + label_h + pad)
        im = Image.open(path)
        if im.mode in ("RGBA", "LA") or "transparency" in im.info:
            im = im.convert("RGBA")
            bg = Image.new("RGB", im.size, (255, 255, 255))
            bg.paste(im, mask=im.getchannel("A"))
            im = bg
        im = im.convert("RGB")
        im.thumbnail((tile_w, tile_h), Image.LANCZOS)
        sheet.paste(im, (x + (tile_w - im.width) // 2, y + label_h))
        d.text((x, y + 2), name.replace("/", " / "), fill=(20, 20, 20))
    out = WORK / "contact.png"
    sheet.save(out)
    return out


# --------------------------------------------------------------------------- main
def main(argv: list[str] | None = None) -> int:
    ap = argparse.ArgumentParser()
    ap.add_argument("--only", default="", help="secteurs|solutions|realisations|insights|apropos|hero")
    ap.add_argument("--json", action="store_true", help="print the full JSON report")
    a = ap.parse_args(argv)
    ensure_dirs()

    groups = {
        "secteurs": SECTEURS,
        "solutions": SOLUTIONS,
        "realisations": REALISATIONS,
        "insights": INSIGHTS,
        "apropos": APROPOS,
    }
    report: list[dict] = []
    items: list[tuple[str, Path]] = []
    for name, crops in groups.items():
        if a.only and a.only != name:
            continue
        for c in crops:
            info = build_photo(c)
            report.append(info)
            items.append((c.out, ROOT / "public" / "images" / c.out))
    if not a.only or a.only == "hero":
        info = build_hero()
        report.append(info)
        items.append(("hero/africa-illustration.png",
                      ROOT / "public" / "images" / "hero" / "africa-illustration.png"))

    print(f"{'file':44s} {'src':>4s} {'WxH':>10s} {'KB':>7s} {'ratio':>6s}")
    for r in report:
        print(f"{r['path']:44s} m{r['src']:<3d} {r['width']}x{r['height']:<6d} "
              f"{r['bytes'] / 1024:7.1f} {r.get('ratio', 0):6.2f}")
    over = [r for r in report if r["bytes"] > BUDGET]
    print(f"\n{len(report)} fichiers, {sum(r['bytes'] for r in report) / 1024:.0f} Ko au total")
    if over:
        print("DEPASSEMENT BUDGET:", [(r["path"], r["bytes"]) for r in over])
    sheet = contact_sheet(items)
    print("planche de contrôle:", sheet)
    if a.json:
        print(json.dumps(report, indent=1, ensure_ascii=False))
    # keep a machine-readable copy for docs/assets.md
    (WORK / "report.json").write_text(json.dumps(report, indent=1, ensure_ascii=False),
                                      encoding="utf-8")
    return 1 if over else 0


if __name__ == "__main__":
    raise SystemExit(main())

