import type { Metadata } from 'next';
import { hasLocale } from 'next-intl';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { notFound } from 'next/navigation';
import type { Locale } from '@/content/schema';
import { getCollection } from '@/content';
import { realisationsCopy } from '@/content/pages/realisations';
import { routing } from '@/i18n/routing';
import { pagePaths } from '@/lib/page-paths';
import { collectionPath } from '@/lib/paths';
import { buildMetadata, breadcrumbJsonLd, JsonLdScript } from '@/lib/seo';
import { PageHero } from '@/components/sections/page-hero';
import { Section, Container, SectionHeading } from '@/components/ui/section';
import { DemoBadge } from '@/components/ui/demo-badge';
import { StatsBand, CtaBand, ProcessSteps } from '@/components/sections/cta-band';
import {
  CaseGrid,
  FeaturedCase,
  SectorFilter,
  type SectorOption,
} from '@/components/sections/realisations/realisations-sections';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const l = (hasLocale(routing.locales, locale) ? locale : routing.defaultLocale) as Locale;
  const copy = realisationsCopy[l];

  return buildMetadata({
    locale: l,
    title: copy.meta.title,
    description: copy.meta.description,
    paths: pagePaths.realisations,
  });
}

export default async function RealisationsPage({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string }>;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  const l = locale as Locale;
  setRequestLocale(l);

  const copy = realisationsCopy[l];
  const tNav = await getTranslations({ locale: l, namespace: 'nav' });

  const cases = getCollection('realisations', l).filter((entry) => entry.data.authorized);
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
    key ? `${allHref}?secteur=${encodeURIComponent(key)}` : allHref;

  return (
    <>
      <PageHero
        eyebrow={copy.hero.eyebrow}
        title={copy.hero.title}
        accent={copy.hero.accent}
        lead={copy.hero.lead}
        primary={{
          label: copy.hero.primary.label,
          href: `/${l}${copy.hero.primary.href}`,
        }}
        secondary={{
          label: copy.hero.secondary.label,
          href: `/${l}${copy.hero.secondary.href}`,
        }}
      />

      <Section>
        <Container>
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <SectionHeading
              eyebrow={copy.cases.eyebrow}
              title={copy.cases.title}
              accent={copy.cases.accent}
              align="stack"
            />
            <SectorFilter
              hrefFor={hrefFor}
              sectors={sectorOptions}
              active={active}
              label={copy.cases.filterLabel}
              allLabel={copy.cases.allSectors}
            />
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-2">
            <p className="text-sm leading-relaxed text-muted">{copy.cases.intro}</p>
            <DemoBadge />
            <span className="text-xs leading-relaxed text-muted">{copy.cases.demoNote}</span>
          </div>

          <CaseGrid
            entries={filtered}
            locale={l}
            empty={copy.cases.empty}
            emptyCta={copy.cases.emptyCta}
            emptyHref={allHref}
          />

          {featured ? (
            <div className="mt-10">
              <FeaturedCase
                entry={featured}
                locale={l}
                sectorTitle={featuredSector}
                copy={copy}
              />
            </div>
          ) : null}
        </Container>
      </Section>

      <StatsBand
        eyebrow={copy.results.eyebrow}
        title={copy.results.title}
        accent={copy.results.accent}
        body={copy.results.body}
        stats={copy.results.stats}
      />

      <Section tone="alt">
        <Container>
          <SectionHeading
            eyebrow={copy.method.eyebrow}
            title={copy.method.title}
            accent={copy.method.accent}
            intro={copy.method.intro}
          />
          <div className="mt-12">
            <ProcessSteps steps={copy.method.steps} />
          </div>
        </Container>
      </Section>

      <CtaBand
        title={copy.cta.title}
        accent={copy.cta.accent}
        body={copy.cta.body}
        ctaLabel={copy.cta.label}
        ctaHref={`/${l}/contact`}
        secondary={{
          label: copy.cta.secondary.label,
          href: `/${l}${copy.cta.secondary.href}`,
        }}
      />

      <JsonLdScript
        data={breadcrumbJsonLd(
          [
            { name: copy.breadcrumbHome, path: '/' },
            { name: tNav('realisations'), path: pagePaths.realisations[l] },
          ],
          l,
        )}
      />
    </>
  );
}
