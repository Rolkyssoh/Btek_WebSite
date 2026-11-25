"""Build labelled contact sheets from the delivered images, for visual review.

    python tools/assets/sheet.py secteurs solutions realisations insights apropos
Writes tools/assets/_work/sheet_<group>.png (two images per row, 640 px wide).
"""
from __future__ import annotations

import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))

from PIL import Image, ImageDraw  # noqa: E402

from lib_assets import OUT_IMAGES, WORK  # noqa: E402

GROUPS = {
    "secteurs": ["secteurs/sante.jpg", "secteurs/commerce-distribution.jpg",
                 "secteurs/restauration-hospitality.jpg", "secteurs/pme-entreprises.jpg",
                 "secteurs/startups-scaleups.jpg"],
    "solutions": ["solutions/smart-queue.jpg", "solutions/invoice-manager.jpg",
                  "solutions/digital-restaurant.jpg", "solutions/smart-transcription.jpg",
                  "realisations/sante-digitalisation.jpg"],
    "realisations": ["realisations/gestion-file-attente.jpg",
                     "realisations/commande-qr-restaurant.jpg",
                     "realisations/factures-entreprises.jpg",
                     "insights/transformation-digitale.jpg",
                     "insights/ia-afrique.jpg", "insights/cybersecurite.jpg"],
    "apropos": ["apropos/founder.jpg"],
}

TILE_W = 620
PAD = 12


def build(group: str, files: list[str]) -> Path:
    tiles = []
    for f in files:
        im = Image.open(OUT_IMAGES / f).convert("RGB")
        if im.width > TILE_W:
            im = im.resize((TILE_W, round(im.height * TILE_W / im.width)), Image.LANCZOS)
        tiles.append((f, im))
    cols = 2
    rows = (len(tiles) + cols - 1) // cols
    rowh = max(t[1].height for t in tiles) + 22
    sheet = Image.new("RGB", (cols * (TILE_W + PAD) + PAD, rows * rowh + PAD), (238, 240, 244))
    d = ImageDraw.Draw(sheet)
    for i, (name, im) in enumerate(tiles):
        col, row = i % cols, i // cols
        x = PAD + col * (TILE_W + PAD)
        y = PAD + row * rowh
        d.text((x, y), f"{name}  ({im.width}x{im.height})", fill=(0, 0, 0))
        sheet.paste(im, (x, y + 16))
    out = WORK / f"sheet_{group}.png"
    sheet.save(out)
    return out


def main(argv: list[str] | None = None) -> int:
    names = argv or sys.argv[1:] or list(GROUPS)
    for g in names:
        print(build(g, GROUPS[g]))
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
