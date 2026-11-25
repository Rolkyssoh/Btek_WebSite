"""Locate photo rectangles inside a mockup region by scanning for non-white pixels.

Usage:
    python tools/assets/analyze.py 3 20 405 1122 560 --thresh 246 --band 20
Prints, for the given search window, the column runs and row runs that are
"content" (i.e. not near-white), which is how the photo rectangles inside the
white cards are found.
"""
from __future__ import annotations

import argparse
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))

from PIL import Image  # noqa: E402

from lib_assets import HERO_SRC, open_mockup  # noqa: E402


def runs(flags: list[bool], label: str, offset: int) -> None:
    out = []
    start = None
    for i, f in enumerate(flags):
        if f and start is None:
            start = i
        elif not f and start is not None:
            out.append((offset + start, offset + i))
            start = None
    if start is not None:
        out.append((offset + start, offset + len(flags)))
    merged = []
    for a, b in out:
        if merged and a - merged[-1][1] <= 1:
            merged[-1] = (merged[-1][0], b)
        else:
            merged.append((a, b))
    print(f"  {label}: " + ", ".join(f"{a}..{b} ({b - a})" for a, b in merged))


def main(argv: list[str] | None = None) -> int:
    ap = argparse.ArgumentParser()
    ap.add_argument("mockup", type=int)
    ap.add_argument("coords", type=int, nargs=4)
    ap.add_argument("--thresh", type=int, default=246)
    ap.add_argument("--min-frac", type=float, default=0.5,
                    help="fraction of non-white samples needed to call a col/row content")
    a = ap.parse_args(argv)
    src = Image.open(HERO_SRC).convert("RGB") if a.mockup == 0 else open_mockup(a.mockup)
    x0, y0, x1, y1 = a.coords
    im = src.crop((x0, y0, x1, y1)).convert("RGB")
    px = im.load()
    w, h = im.size

    def nonwhite(x, y):
        r, g, b = px[x, y]
        return not (r >= a.thresh and g >= a.thresh and b >= a.thresh)

    cols = []
    for x in range(w):
        n = sum(1 for y in range(h) if nonwhite(x, y))
        cols.append(n / h > a.min_frac)
    rows = []
    for y in range(h):
        n = sum(1 for x in range(w) if nonwhite(x, y))
        rows.append(n / w > a.min_frac)
    print(f"window x{x0}..{x1} y{y0}..{y1}  ({w}x{h})")
    runs(cols, "cols", x0)
    runs(rows, "rows", y0)
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
