"""Compresse les captures de recette en JPEG pour la documentation."""
import os

from PIL import Image

SRC = r"D:\DeepSeek_Harness\af-consulting-next\.recette"
DST = r"D:\DeepSeek_Harness\af-consulting-next\docs\captures"

os.makedirs(DST, exist_ok=True)

mapping = [
    ("p-home-fr.png", "accueil-fr.jpg", 1200),
    ("p-home-en.png", "accueil-en.jpg", 1200),
    ("p-home-mobile.png", "accueil-mobile-fr.jpg", 420),
    ("p-expertises-fr.png", "expertises-fr.jpg", 1100),
    ("p-cyber-fr.png", "cybersecurite-fr.jpg", 1100),
    ("p-solutions-fr.png", "solutions-fr.jpg", 1100),
    ("p-apropos-fr.png", "a-propos-fr.jpg", 1100),
    ("p-approche-fr.png", "approche-fr.jpg", 1100),
    ("p-renfort-fr.png", "renfort-ingenierie-fr.jpg", 1100),
    ("p-contact-fr.png", "contact-fr.jpg", 1100),
    ("p-insights-fr.png", "insights-fr.jpg", 1100),
    ("p-blog-fr.png", "blog-fr.jpg", 1100),
    ("p-blog-category-fr.png", "blog-categorie-fr.jpg", 1100),
    ("p-admin-list.png", "admin-articles.jpg", 1100),
]

total = 0
for src, dst, width in mapping:
    img = Image.open(os.path.join(SRC, src)).convert("RGB")
    ratio = width / img.width
    resized = img.resize((width, max(1, int(img.height * ratio))), Image.LANCZOS)
    out = os.path.join(DST, dst)
    resized.save(out, "JPEG", quality=78, optimize=True, progressive=True)
    size = os.path.getsize(out)
    total += size
    print(f"{dst:28s} {resized.width}x{resized.height} {size / 1024:6.0f} Ko")

print(f"\nTotal : {total / 1024 / 1024:.2f} Mo pour {len(mapping)} captures")
