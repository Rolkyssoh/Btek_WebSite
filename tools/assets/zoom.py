"""Zoom into a region of a mockup for visual verification.

Usage (from the repo root):
    python tools/assets/zoom.py 3 30 400 1122 620 --scale 2
    python tools/assets/zoom.py 1 590 40 1122 320 --scale 3 --grid 25
Writes tools/assets/_work/zoom_<n>_<box>.png and prints the path.

`--grid N` overprints a labelled coordinate grid every N source pixels so the
exact crop boxes can be read off the image.
"""
from __future__ import annotations

import argparse
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))

from PIL import Image, ImageDraw  # noqa: E402

from lib_assets import HERO_SRC, WORK, box, open_mockup  # noqa: E402


def grid_overlay(img: Image.Image, ox: int, oy: int, step: int, scale: float = 1.0) -> Image.Image:
    out = img.convert("RGB").copy()
    d = ImageDraw.Draw(out)
    w, h = out.size
    # `step` is in source pixels; lines are drawn every step*scale scaled pixels
    s = int(round(step * scale))
    for x in range(0, w, s):
        label = ox + int(round(x / scale))
        d.line([(x, 0), (x, h)], fill=(255, 0, 128), width=1)
        d.text((x + 2, 2), str(label), fill=(255, 0, 128))
        d.text((x + 2, h - 12), str(label), fill=(255, 0, 128))
    for y in range(0, h, s):
        label = oy + int(round(y / scale))
        d.line([(0, y), (w, y)], fill=(0, 200, 255), width=1)
        d.text((2, y + 1), str(label), fill=(0, 90, 160))
        d.text((w - 40, y + 1), str(label), fill=(0, 90, 160))
    return out


def main(argv: list[str] | None = None) -> int:
    ap = argparse.ArgumentParser()
    ap.add_argument("mockup", type=int, help="1..7, or 0 for media/image1.png")
    ap.add_argument("coords", type=int, nargs=4, metavar=("X0", "Y0", "X1", "Y1"))
    ap.add_argument("--scale", type=float, default=2.0)
    ap.add_argument("--grid", type=int, default=0, help="grid step in source px")
    ap.add_argument("--tag", default="")
    a = ap.parse_args(argv)

    src = Image.open(HERO_SRC).convert("RGB") if a.mockup == 0 else open_mockup(a.mockup)
    x0, y0, x1, y1 = box(a.coords)
    region = src.crop((x0, y0, x1, y1))
    if a.scale != 1:
        region = region.resize((int(region.width * a.scale), int(region.height * a.scale)),
                               Image.LANCZOS)
    if a.grid:
        region = grid_overlay(region, x0, y0, a.grid, a.scale)
    WORK.mkdir(parents=True, exist_ok=True)
    tag = f"_{a.tag}" if a.tag else ""
    name = f"zoom_m{a.mockup}{tag}_{x0}_{y0}_{x1}_{y1}.png"
    out = WORK / name
    region.save(out)
    print(out)
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
