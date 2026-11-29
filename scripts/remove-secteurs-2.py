import pathlib


def patch(path, replacements):
    p = pathlib.Path(path)
    text = p.read_text(encoding="utf-8")
    for old, new in replacements:
        if old not in text:
            raise SystemExit(f"MOTIF ABSENT dans {path} : {old[:90]}")
        text = text.replace(old, new)
    p.write_text(text, encoding="utf-8", newline="\n")
    print("patch", path)


# 1. Fiche expertise : retirer les secteurs liés (plus de pages secteurs)
patch(
    "src/app/[locale]/expertises/[slug]/page.tsx",
    [
        (
            """  const relatedSecteurs = entry.data.relatedSecteurs
    .map((key) => getByTranslationKey('secteurs', locale, key))
    .filter((item): item is ContentEntry<'secteurs'> => item !== undefined);

""",
            "",
        ),
        (
            """  const meta = [
    ...(relatedSecteurs.length > 0
      ? [
          {
            label: copy.meta.secteurs,
            value: relatedSecteurs.map((secteur) => secteur.data.title).join(' · '),
          },
        ]
      : []),
    ...(updated ? [{ label: copy.meta.updated, value: updated }] : []),
  ];""",
            """  const meta = [...(updated ? [{ label: copy.meta.updated, value: updated }] : [])];""",
        ),
    ],
)

# Section « secteurs liés » de la fiche expertise (bloc complet)
p = pathlib.Path("src/app/[locale]/expertises/[slug]/page.tsx")
s = p.read_text(encoding="utf-8")
start = s.index("      {relatedSecteurs.length > 0 ? (")
end = s.index("      {relatedRealisations.length > 0 ? (")
s = s[:start] + s[end:]
p.write_text(s, encoding="utf-8", newline="\n")
print("patch expertises/[slug] : bloc secteurs retiré")

# 2. Liste des réalisations : plus de filtre par secteur (page redevient statique)
patch(
    "src/app/[locale]/realisations/page.tsx",
    [
        (
            """import {
  CaseGrid,
  FeaturedCase,
  SectorFilter,
  type SectorOption,
} from '@/components/sections/realisations/realisations-sections';""",
            """import {
  CaseGrid,
  FeaturedCase,
} from '@/components/sections/realisations/realisations-sections';""",
        ),
        (
            """export default async function RealisationsPage({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string }>;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {""",
            """export default async function RealisationsPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {""",
        ),
        (
            """  const cases = getCollection('realisations', l).filter((entry) => entry.data.authorized);
  const secteurs = getCollection('secteurs', l);

  const sectorOptions: SectorOption[] = [];
  for (const entry of cases) {
    if (sectorOptions.some((option) => option.key === entry.data.sector)) continue;
    const secteur = secteurs.find(
      (candidate) => candidate.data.translationKey === entry.data.sector,
    );
    sectorOptions.push({
      key: entry.data.sector,
      title: secteur?.data.title ?? entry.data.sector,
    });
  }

  const { secteur } = await searchParams;
  const requested = Array.isArray(secteur) ? secteur[0] : secteur;
  const active = requested && sectorOptions.some((option) => option.key === requested)
    ? requested
    : undefined;
  const filtered = active
    ? cases.filter((entry) => entry.data.sector === active)
    : cases;
  const featured = filtered[0];
  const featuredSector = featured
    ? (sectorOptions.find((option) => option.key === featured.data.sector)?.title ??
      featured.data.sector)
    : '';

  const allHref = collectionPath(l, 'realisations');
  const hrefFor = (key?: string) =>
    key ? `${allHref}?secteur=${encodeURIComponent(key)}` : allHref;""",
            """  const cases = getCollection('realisations', l).filter((entry) => entry.data.authorized);
  const secteurs = getCollection('secteurs', l);

  const featured = cases[0];
  const featuredSector = featured
    ? (secteurs.find((candidate) => candidate.data.translationKey === featured.data.sector)
        ?.data.title ?? featured.data.sector)
    : '';

  const allHref = collectionPath(l, 'realisations');""",
        ),
        (
            """            <SectorFilter
              hrefFor={hrefFor}
              sectors={sectorOptions}
              active={active}
              label={copy.cases.filterLabel}
              allLabel={copy.cases.allSectors}
            />
""",
            "",
        ),
        ("            entries={filtered}", "            entries={cases}"),
    ],
)

# 3. Fiche réalisation : secteur affiché sans lien
patch(
    "src/app/[locale]/realisations/[slug]/page.tsx",
    [
        (
            """  const secteur = getCollection('secteurs', l).find(
    (candidate) => candidate.data.translationKey === entry.data.sector,
  );
  const sectorTitle = secteur?.data.title ?? entry.data.sector;
  const sectorHref = secteur
    ? entryPath(l, 'secteurs', secteur.data.slug)
    : collectionPath(l, 'secteurs');""",
            """  const secteur = getCollection('secteurs', l).find(
    (candidate) => candidate.data.translationKey === entry.data.sector,
  );
  const sectorTitle = secteur?.data.title ?? entry.data.sector;""",
        ),
        (
            "              sector={{ title: sectorTitle, href: sectorHref }}",
            "              sector={{ title: sectorTitle }}",
        ),
    ],
)

# 4. Composants réalisations : filtre retiré, secteur affiché en texte
patch(
    "src/components/sections/realisations/realisations-sections.tsx",
    [
        (
            """export type SectorOption = { key: string; title: string };

/** Filtre par secteur : simple navigation par liens, sans JavaScript dédié. */
export function SectorFilter({
  hrefFor,
  sectors,
  active,
  label,
  allLabel,
}: {
  hrefFor: (key?: string) => string;
  sectors: SectorOption[];
  active?: string;
  label: string;
  allLabel: string;
}) {
  return (
    <nav aria-label={label}>
      <ul className="flex flex-wrap gap-2">
        <li>
          <FilterPill href={hrefFor()} active={!active}>
            {allLabel}
          </FilterPill>
        </li>
        {sectors.map((sector) => (
          <li key={sector.key}>
            <FilterPill href={hrefFor(sector.key)} active={active === sector.key}>
              {sector.title}
            </FilterPill>
          </li>
        ))}
      </ul>
    </nav>
  );
}

function FilterPill({
  href,
  active,
  children,
}: {
  href: string;
  active: boolean;
  children: ReactNode;
}) {
  return (
    <Link
      href={href}
      aria-current={active ? 'true' : undefined}
      className={cn(
        'inline-flex min-h-11 items-center rounded-full border px-4 text-sm font-medium transition-colors',
        active
          ? 'border-night bg-night text-white'
          : 'border-line bg-surface text-ink-soft hover:border-brand hover:text-brand',
      )}
    >
      {children}
    </Link>
  );
}

""",
            "",
        ),
        ("  sector: { title: string; href: string };", "  sector: { title: string };"),
        (
            """        <Link
          href={sector.href}
          className="mt-4 inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-brand"
        >
          {sector.title}
          <ArrowRight className="size-4" aria-hidden="true" />
        </Link>""",
            """        <p className="mt-4 inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-brand">
          {sector.title}
        </p>""",
        ),
    ],
)

print("\nBatch 2 appliqué")
