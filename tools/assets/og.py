"""Build the Open Graph fallback image  public/images/og-default.png  (1200x630).

`src/lib/seo.tsx` hard-codes `/images/og-default.png`; without this file every page
would advertise a missing social preview.  Bonus deliverable (not in the asset brief):
placeholder built from the same hero art, to be replaced by the communication team.

    python tools/assets/og.py
"""
from __future__ import annotations

import sys
from pathlib import Path

import numpy as np
from PIL import Image, ImageDraw, ImageFilter, ImageFont

sys.path.insert(0, str(Path(__file__).resolve().parent))

from lib_assets import OUT_IMAGES, WORK, save_png  # noqa: E402

W, H = 1200, 630
NAVY_TOP = (15, 13, 42)
NAVY_BOT = (35, 32, 92)
GOLD = (212, 168, 83)
WHITE = (245, 244, 255)
SOFT = (214, 210, 238)

FONT_BOLD = Path(r"C:\Windows\Fonts\segoeuib.ttf")
FONT_REG = Path(r"C:\Windows\Fonts\segoeui.ttf")


def gradient() -> Image.Image:
    ys, xs = np.mgrid[0:H, 0:W].astype(np.float32)
    t = (xs / W * 0.35 + ys / H * 0.65)
    t = np.clip(t, 0, 1)[..., None]
    top = np.array(NAVY_TOP, dtype=np.float32)
    bot = np.array(NAVY_BOT, dtype=np.float32)
    arr = top * (1 - t) + bot * t
    # halo doré derrière l'illustration, à droite
    cx, cy = 880, 330
    d = np.sqrt(((xs - cx) / 620.0) ** 2 + ((ys - cy) / 460.0) ** 2)
    halo = np.clip(1 - d, 0, 1)[..., None] ** 1.6
    arr = arr + np.array(GOLD, dtype=np.float32) * halo * 0.16
    return Image.fromarray(np.clip(arr, 0, 255).astype(np.uint8), "RGB")


def main() -> int:
    canvas = gradient().convert("RGBA")

    # --- illustration du hero, adoucie sur ses bords
    hero = Image.open(OUT_IMAGES / "hero" / "africa-illustration.png").convert("RGBA")
    hh = 520
    hero = hero.resize((round(hero.width * hh / hero.height), hh), Image.LANCZOS)
    x = W - hero.width - 26
    y = (H - hero.height) // 2 - 6
    glow = Image.new("RGBA", canvas.size, (0, 0, 0, 0))
    ImageDraw.Draw(glow).ellipse([x + 30, y + 60, x + hero.width - 30, y + hero.height - 40],
                                 fill=GOLD + (26,))
    glow = glow.filter(ImageFilter.GaussianBlur(60))
    canvas = Image.alpha_composite(canvas, glow)
    canvas.alpha_composite(hero, (x, y))

    # --- voile sombre pour la lisibilité du texte à gauche
    veil = Image.new("RGBA", canvas.size, (0, 0, 0, 0))
    dv = ImageDraw.Draw(veil)
    dv.rectangle([0, 0, 640, H], fill=(13, 11, 38, 168))
    veil = veil.filter(ImageFilter.GaussianBlur(70))
    canvas = Image.alpha_composite(canvas, veil)

    d = ImageDraw.Draw(canvas)
    bold = ImageFont.truetype(str(FONT_BOLD), 70)
    tag = ImageFont.truetype(str(FONT_REG), 31)
    eyebrow = ImageFont.truetype(str(FONT_BOLD), 17)

    left = 74
    d.text((left, 168), "AFRIQUE CONNECTÉE  ·  TRANSFORMATION DIGITALE",
           font=eyebrow, fill=GOLD)
    d.text((left, 208), "Af-consulting", font=bold, fill=WHITE)
    d.rectangle([left + 3, 300, left + 118, 305], fill=GOLD)
    d.text((left, 332), "Conseil, technologie et", font=tag, fill=SOFT)
    d.text((left, 376), "transformation digitale", font=tag, fill=SOFT)
    d.text((left, 452), "Nous conseillons. Nous construisons. Nous transformons.",
           font=ImageFont.truetype(str(FONT_REG), 22), fill=(178, 174, 212))

    out = OUT_IMAGES / "og-default.png"
    pal = canvas.convert("RGB").convert("P", palette=Image.ADAPTIVE, colors=256,
                                       dither=Image.FLOYDSTEINBERG)
    pal.save(out, "PNG", optimize=True)
    info = {"path": str(out.relative_to(OUT_IMAGES.parents[1])).replace("\\", "/"),
            "width": W, "height": H, "bytes": out.stat().st_size}
    print(info)
    canvas.convert("RGB").save(WORK / "og_preview.png")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
