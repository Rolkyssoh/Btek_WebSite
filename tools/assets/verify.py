"""QA gate for the delivered visuals.

    python tools/assets/verify.py
Checks every expected file: exists, min width, < 300 KB, JPEG progressive (or PNG
with alpha for the hero), expected aspect ratio; prints a table and a JSON report
and exits non-zero when a constraint is broken.
"""
from __future__ import annotations

import json
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))

from PIL import Image  # noqa: E402

from lib_assets import OUT_IMAGES, WORK  # noqa: E402

BUDGET = 300 * 1024
MIN_W = 640
HERO_MIN_W = 900

# path -> (expected aspect, tolerance)
EXPECTED = {
    "secteurs/sante.jpg": (16 / 9, 0.02),
    "secteurs/commerce-distribution.jpg": (16 / 9, 0.02),
    "secteurs/restauration-hospitality.jpg": (16 / 9, 0.02),
    "secteurs/pme-entreprises.jpg": (16 / 9, 0.02),
    "secteurs/startups-scaleups.jpg": (16 / 9, 0.02),
    "solutions/smart-queue.jpg": (16 / 10, 0.02),
    "solutions/invoice-manager.jpg": (16 / 10, 0.02),
    "solutions/digital-restaurant.jpg": (16 / 10, 0.02),
    "solutions/smart-transcription.jpg": (16 / 10, 0.02),
    "realisations/sante-digitalisation.jpg": (16 / 9, 0.02),
    "realisations/gestion-file-attente.jpg": (16 / 9, 0.02),
    "realisations/commande-qr-restaurant.jpg": (16 / 9, 0.02),
    "realisations/factures-entreprises.jpg": (16 / 9, 0.02),
    "insights/transformation-digitale.jpg": (16 / 9, 0.02),
    "insights/ia-afrique.jpg": (16 / 9, 0.02),
    "insights/cybersecurite.jpg": (16 / 9, 0.02),
    "apropos/founder.jpg": (4 / 5, 0.02),
    "hero/africa-illustration.png": (None, None),
    # bonus: aperçu social référencé par src/lib/seo.tsx (pas d'alpha attendu)
    "og-default.png": (1200 / 630, 0.01),
}


def main() -> int:
    problems: list[str] = []
    rows: list[dict] = []
    for rel, (ratio, tol) in EXPECTED.items():
        path = OUT_IMAGES / rel
        if not path.exists():
            problems.append(f"{rel}: MANQUANT")
            continue
        im = Image.open(path)
        size = path.stat().st_size
        info = {"path": f"public/images/{rel}", "bytes": size,
                "width": im.width, "height": im.height, "mode": im.mode,
                "format": im.format, "ratio": round(im.width / im.height, 3)}
        if im.format == "JPEG":
            info["progressive"] = bool(im.info.get("progressive"))
            if not info["progressive"]:
                problems.append(f"{rel}: JPEG non progressif")
            if im.mode != "RGB":
                problems.append(f"{rel}: mode {im.mode} != RGB")
        if rel.endswith(".png"):
            # palette PNGs keep their transparency in info['transparency']
            info["has_alpha"] = "A" in im.getbands() or "transparency" in im.info
            if not info["has_alpha"] and rel != "og-default.png":
                problems.append(f"{rel}: pas d'alpha")
        if size > BUDGET:
            problems.append(f"{rel}: {size / 1024:.0f} Ko > 300 Ko")
        if rel.endswith(".png"):
            if im.width < HERO_MIN_W:
                problems.append(f"{rel}: largeur {im.width} < {HERO_MIN_W}")
        elif im.width < MIN_W:
            problems.append(f"{rel}: largeur {im.width} < {MIN_W}")
        if ratio and abs(im.width / im.height - ratio) > tol:
            problems.append(f"{rel}: ratio {im.width / im.height:.3f} != {ratio:.3f}")
        rows.append(info)

    print(f"{'fichier':46s} {'format':>5s} {'dim.':>10s} {'poids':>8s} {'ratio':>6s}")
    for r in rows:
        print(f"{r['path']:46s} {r['format']:>5s} {r['width']}x{r['height']:<6d} "
              f"{r['bytes'] / 1024:7.1f} {r['ratio']:6.3f}")
    total = sum(r["bytes"] for r in rows)
    print(f"\n{len(rows)} fichiers — {total / 1024:.0f} Ko au total, "
          f"max {max(r['bytes'] for r in rows) / 1024:.0f} Ko")
    if problems:
        print("\nPROBLEMES :")
        for p in problems:
            print("  -", p)
    else:
        print("Toutes les contraintes sont respectées.")
    (WORK / "verify.json").write_text(json.dumps({"files": rows, "problems": problems},
                                                 indent=1, ensure_ascii=False),
                                      encoding="utf-8")
    return 1 if problems else 0


if __name__ == "__main__":
    raise SystemExit(main())
