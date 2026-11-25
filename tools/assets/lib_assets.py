"""Shared helpers for the Af-consulting mockup asset extraction pipeline.

All source mockups live in  D:\\DeepSeek_Harness\\afc_review\\v2\\mockups  (1122x1402 px).
High-resolution hero art lives in D:\\DeepSeek_Harness\\afc_review\\v2\\media\\image1.png (1672x941).

Every crop box in crop.py is expressed as  (x0, y0, x1, y1)  in *mockup* pixels,
exclusive of the right/bottom edge.  Run `python tools/assets/zoom.py <n> x0 y0 x1 y1`
to inspect a box before adding it to the crop table.
"""
from __future__ import annotations

from pathlib import Path

import numpy as np
from PIL import Image

# ---------------------------------------------------------------- paths
ROOT = Path(r"D:\DeepSeek_Harness\af-consulting-next")
MOCKUPS = Path(r"D:\DeepSeek_Harness\afc_review\v2\mockups")
MEDIA = Path(r"D:\DeepSeek_Harness\afc_review\v2\media")
OUT_IMAGES = ROOT / "public" / "images"
WORK = ROOT / "tools" / "assets" / "_work"

MOCKUP = {n: MOCKUPS / f"desktop-pages-{n:02d}.png" for n in range(1, 8)}
HERO_SRC = MEDIA / "image1.png"  # 1672x941 high-res hero


def ensure_dirs() -> None:
    for sub in ("hero", "secteurs", "solutions", "realisations", "insights", "apropos"):
        (OUT_IMAGES / sub).mkdir(parents=True, exist_ok=True)
    WORK.mkdir(parents=True, exist_ok=True)


def open_mockup(n: int) -> Image.Image:
    return Image.open(MOCKUP[n]).convert("RGB")


def open_hero() -> Image.Image:
    return Image.open(HERO_SRC).convert("RGB")


def box(b) -> tuple[int, int, int, int]:
    """Validate and normalise a crop box."""
    x0, y0, x1, y1 = (int(round(v)) for v in b)
    assert x1 > x0 and y1 > y0, f"bad box {b}"
    return x0, y0, x1, y1


# ---------------------------------------------------------------- geometry
def resize_to(img: Image.Image, width: int) -> Image.Image:
    """Lanczos up/downscale to an exact pixel width."""
    if img.width == width:
        return img
    h = max(1, int(round(img.height * width / img.width)))
    return img.resize((width, h), Image.LANCZOS)


# ---------------------------------------------------------------- masks
def _smoothstep(t: np.ndarray) -> np.ndarray:
    t = np.clip(t, 0.0, 1.0)
    return t * t * (3 - 2 * t)


def edge_fade(w: int, h: int, left: int = 0, top: int = 0, right: int = 0,
              bottom: int = 0) -> np.ndarray:
    """Float alpha 0..1 with a smoothstep ramp on each requested edge."""
    ax = np.ones(w, dtype=np.float32)
    ay = np.ones(h, dtype=np.float32)
    if left:
        ramp = _smoothstep(np.arange(w, dtype=np.float32) / max(left, 1))
        ax *= ramp
    if right:
        ramp = _smoothstep((w - 1 - np.arange(w, dtype=np.float32)) / max(right, 1))
        ax *= ramp
    if top:
        ramp = _smoothstep(np.arange(h, dtype=np.float32) / max(top, 1))
        ay *= ramp
    if bottom:
        ramp = _smoothstep((h - 1 - np.arange(h, dtype=np.float32)) / max(bottom, 1))
        ay *= ramp
    return np.outer(ay, ax).astype(np.float32)


def radial_vignette(w: int, h: int, cx: float = 0.5, cy: float = 0.5,
                    rx: float = 0.5, ry: float = 0.5, start: float = 0.7) -> np.ndarray:
    """Elliptical alpha: 1.0 inside `start` of the radius, smoothstep down to 0 at the edge."""
    ys, xs = np.mgrid[0:h, 0:w].astype(np.float32)
    dx = (xs - cx * (w - 1)) / max(rx * w, 1)
    dy = (ys - cy * (h - 1)) / max(ry * h, 1)
    d = np.sqrt(dx * dx + dy * dy)
    a = 1.0 - _smoothstep((d - start) / max(1.0 - start, 1e-3))
    return a.astype(np.float32)


def apply_alpha(img: Image.Image, alpha: np.ndarray) -> Image.Image:
    out = img.convert("RGBA")
    a = Image.fromarray((np.clip(alpha, 0, 1) * 255).astype(np.uint8), "L")
    out.putalpha(a)
    return out


def background_key(img: Image.Image, thresh: float = 0.08, blur: float = 5.0,
                   iters: int = 1500) -> np.ndarray:
    """Alpha 0..1 mask of the picture *content*: the near-white page background
    connected to the crop border is flooded away, everything else stays opaque.

    Used to lift the « Afrique connectée » art off the mockup's white page
    background so the PNG can sit on a light or a dark hero without a visible
    rectangle.  Interior highlights are preserved because the flood only travels
    through near-white pixels linked to the border.
    """
    from PIL import ImageFilter

    arr = np.asarray(img.convert("RGB")).astype(np.int16)
    h, w, _ = arr.shape
    dev = (255 - arr).max(axis=2).astype(np.float32) / 255.0
    near_white = dev < thresh
    bg = np.zeros((h, w), bool)
    bg[0, :] = near_white[0, :]
    bg[-1, :] = near_white[-1, :]
    bg[:, 0] = near_white[:, 0]
    bg[:, -1] = near_white[:, -1]
    for _ in range(iters):
        grow = bg.copy()
        grow[1:, :] |= bg[:-1, :]
        grow[:-1, :] |= bg[1:, :]
        grow[:, 1:] |= bg[:, :-1]
        grow[:, :-1] |= bg[:, 1:]
        grow &= near_white
        if (grow == bg).all():
            break
        bg = grow
    mask = Image.fromarray(((~bg) * 255).astype(np.uint8), "L")
    if blur:
        mask = mask.filter(ImageFilter.GaussianBlur(blur))
    return np.asarray(mask).astype(np.float32) / 255.0


# ---------------------------------------------------------------- io
def save_jpeg(img: Image.Image, path: Path, quality: int = 85) -> dict:
    path.parent.mkdir(parents=True, exist_ok=True)
    if img.mode != "RGB":
        img = img.convert("RGB")
    img.save(path, "JPEG", quality=quality, optimize=True, progressive=True, subsampling=1)
    return {"path": str(path.relative_to(ROOT)).replace("\\", "/"),
            "width": img.width, "height": img.height,
            "bytes": path.stat().st_size}


def save_png(img: Image.Image, path: Path, quantize: int = 0) -> dict:
    """Save PNG; `quantize` (e.g. 256) enables FastOctree palette reduction with
    per-entry alpha, which keeps the soft edge while cutting the file size."""
    path.parent.mkdir(parents=True, exist_ok=True)
    out = img
    if quantize and img.mode == "RGBA":
        out = img.quantize(colors=quantize, method=Image.FASTOCTREE)
    out.save(path, "PNG", optimize=True)
    return {"path": str(path.relative_to(ROOT)).replace("\\", "/"),
            "width": img.width, "height": img.height,
            "bytes": path.stat().st_size,
            "quantized": bool(quantize)}


def downscale_to_budget(img: Image.Image, path: Path, budget: int = 300 * 1024,
                        quality: int = 85, min_q: int = 72,
                        min_width: int = 640) -> dict:
    """Save JPEG, stepping quality then width down until under `budget` bytes."""
    q = quality
    cur = img
    while True:
        info = save_jpeg(cur, path, quality=q)
        if info["bytes"] <= budget:
            info["quality"] = q
            return info
        if q > min_q:
            q -= 3
            continue
        if cur.width > min_width:
            cur = resize_to(cur, max(min_width, int(cur.width * 0.88)))
            q = quality
            continue
        info["quality"] = q
        return info  # cannot do better, caller reports the overshoot
