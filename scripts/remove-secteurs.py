import pathlib
import re
import shutil


def patch(path, replacements, required=True):
    p = pathlib.Path(path)
    text = p.read_text(encoding="utf-8")
    for old, new in replacements:
        if old not in text:
            if required:
                raise SystemExit(f"MOTIF ABSENT dans {path} : {old[:80]}")
            print("absent (ignoré) :", path, "|", old[:60])
            continue
        text = text.replace(old, new)
    p.write_text(text, encoding="utf-8", newline="\n")
    print("patch", path)


# 1. En-tête : retirer l'entrée Secteurs et son méga-menu
patch(
    "src/components/layout/site-header.tsx",
    [
        ("  const secteurs = getCollection('secteurs', locale);\n", ""),
        (
            """    {
      key: 'secteurs',
      label: t('secteurs'),
      href: localizedHref(locale, pagePaths.secteurs),
      children: secteurs.map((entry) => ({
        href: entryPath(locale, 'secteurs', entry.data.slug),
        label: entry.data.title,
        summary: entry.data.summary,
        icon: entry.data.icon,
      })),
      allHref: collectionPath(locale, 'secteurs'),
      allLabel: t('allSecteurs'),
    },
""",
            "",
        ),
    ],
)

# 2. Pied de page : retirer la colonne Secteurs
patch(
    "src/components/layout/site-footer.tsx",
    [
        ("  const secteurs = getCollection('secteurs', locale).slice(0, 5);\n", ""),
        (
            """          <FooterColumn
            title={t('secteurTitle')}
            links={secteurs.map((entry) => ({
              label: entry.data.title,
              href: entryPath(locale, 'secteurs', entry.data.slug),
            }))}
          />

""",
            "",
        ),
        (
            "grid gap-10 lg:grid-cols-[1.25fr_0.9fr_0.9fr_0.9fr_1.05fr]",
            "grid gap-10 lg:grid-cols-[1.25fr_1fr_1fr_1.05fr]",
        ),
    ],
)

# 3. Accueil : retirer la section Secteurs
patch(
    "src/app/[locale]/page.tsx",
    [
        ("  SecteursSection,\n", ""),
        ("      <SecteursSection locale={locale as Locale} copy={copy} />\n", ""),
    ],
)

# 4. Bloc Secteurs du composant home-sections
p = pathlib.Path("src/components/sections/home/home-sections.tsx")
s = p.read_text(encoding="utf-8")
start = s.index("/** Bloc secteurs : cinq cartes visuelles. */")
end = s.index("/** Bloc solutions produit. */")
s = s[:start] + s[end:]
s = s.replace(
    "import { ExpertiseCard, SecteurCard, SolutionCard, CaseCard, ArticleCard } from '@/components/sections/cards';",
    "import { ExpertiseCard, SolutionCard, CaseCard, ArticleCard } from '@/components/sections/cards';",
)
p.write_text(s, encoding="utf-8", newline="\n")
print("patch home-sections (bloc Secteurs retiré)")

# 5. Copy d'accueil : retirer le bloc `secteurs`
p = pathlib.Path("src/content/pages/home.ts")
s = p.read_text(encoding="utf-8")

# type
type_block = """  secteurs: {
    eyebrow: string;
    title: string;
    accent: string;
    intro: string;
    all: string;
  };
"""
if type_block not in s:
    raise SystemExit("type secteurs introuvable")
s = s.replace(type_block, "", 1)

# copies FR puis EN (blocs complets)
fr_block = re.search(
    r"    secteurs: \{\n      eyebrow: 'Nos secteurs',.*?\n    \},\n(?=    solutions: \{)",
    s,
    re.S,
)
if not fr_block:
    raise SystemExit("bloc FR secteurs introuvable")
s = s[: fr_block.start()] + s[fr_block.end() :]

en_block = re.search(
    r"    secteurs: \{\n      eyebrow: 'Industries',.*?\n    \},\n(?=    solutions: \{)",
    s,
    re.S,
)
if not en_block:
    raise SystemExit("bloc EN secteurs introuvable")
s = s[: en_block.start()] + s[en_block.end() :]

p.write_text(s, encoding="utf-8", newline="\n")
print("patch home.ts (copy secteurs retiré)")

# 6. Sitemap : retirer la route et les fiches secteurs
patch(
    "src/app/sitemap.ts",
    [
        ("    pagePaths.secteurs,\n", ""),
        (
            "  for (const collection of COLLECTIONS) {\n    if (collection === 'legal') continue;",
            "  for (const collection of COLLECTIONS) {\n    if (collection === 'legal' || collection === 'secteurs') continue;",
        ),
    ],
)

# 7. Routes i18n : retirer les segments secteurs
patch(
    "src/i18n/routing.ts",
    [
        ("    '/secteurs': { fr: '/secteurs', en: '/industries' },\n", ""),
        ("    '/secteurs/[slug]': { fr: '/secteurs/[slug]', en: '/industries/[slug]' },\n", ""),
    ],
)

# 8. Chemins de page : retirer secteurs
patch(
    "src/lib/page-paths.ts",
    [("  secteurs: { fr: '/secteurs', en: '/industries' },\n", "")],
)

# 9. Carte des alternates : retirer la paire statique et les fiches secteurs
patch(
    "src/lib/route-map.ts",
    [
        ("  ['/secteurs', '/industries'],\n", ""),
        (
            "    if (collection === 'legal') continue;",
            "    if (collection === 'legal' || collection === 'secteurs') continue;",
        ),
    ],
)

print("\\nÉtapes 1-9 appliquées")
