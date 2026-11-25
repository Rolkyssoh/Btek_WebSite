import type { Metadata } from 'next';
import { hasLocale } from 'next-intl';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { notFound } from 'next/navigation';
import type { Locale } from '@/content/schema';
import { getCollection, getDetailParams, getEntry, getTranslation } from '@/content';
import { realisationsCopy } from '@/content/pages/realisations';
import { routing } from '@/i18n/routing';
import { pagePaths } from '@/lib/page-paths';
import { collectionPath, entryPath } from '@/lib/paths';
import { buildMetadata, breadcrumbJsonLd, JsonLdScript } from '@/lib/seo';
import { EntryHero } from '@/components/content/entry-hero';
import { Section, Container } from '@/components/ui/section';
import { StatsBand, CtaBand } from '@/components/sections/cta-band';
import {
  CaseAside,
  CaseStory,
  RelatedCases,
} from '@/components/sections/realisations/realisations-sections';

export function generateStaticParams() {
  return getDetailParams('realisations');
}

export const dynamicParams = false;

/** Les titres éditoriaux portent déjà la marque : on évite un doublon au template. */
function withoutBrand(title: string): string {
  return title.replace(/\s*\|\s*Af-consulting\s*$/i, '');
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale, slug } = await params;
  const l = (hasLocale(routing.locales, locale) ? locale : routing.defaultLocale) as Locale;
  const entry = getEntry('realisations', l, slug);
  if (!entry) return {};

  const translation = getTranslation(entry, l === 'fr' ? 'en' : 'fr');
  const frSlug = l === 'fr' ? entry.data.slug : (translation?.data.slug ?? entry.data.slug);
  const enSlug = l === 'en' ? entry.data.slug : (translation?.data.slug ?? entry.data.slug);

  return buildMetadata({
    locale: l,
    title: withoutBrand(entry.data.seo.title ?? entry.data.title),
    description: entry.data.seo.description ?? entry.data.summary,
    paths: {
      fr: `/realisations/${frSlug}`,
      en: `/case-studies/${enSlug}`,
    },
    image: entry.data.image,
  });
}

export default async function RealisationDetailPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  const l = locale as Locale;
  setRequestLocale(l);

  const entry = getEntry('realisations', l, slug);
  if (!entry) notFound();

  const copy = realisationsCopy[l];
  const tNav = await getTranslations({ locale: l, namespace: 'nav' });
  const tA11y = await getTranslations({ locale: l, namespace: 'a11y' });

  const secteur = getCollection('secteurs', l).find(
    (candidate) => candidate.data.translationKey === entry.data.sector,
  );
  const sectorTitle = secteur?.data.title ?? entry.data.sector;
  const sectorHref = secteur
    ? entryPath(l, 'secteurs', secteur.data.slug)
    : collectionPath(l, 'secteurs');

  const related = getCollection('realisations', l).filter(
    (candidate) => candidate.data.authorized && candidate.data.slug !== entry.data.slug,
  );

  const contactHref = `/${l}/contact`;
  const sectionsPath = pagePaths.realisations[l];
  const detailPath = `${sectionsPath}/${entry.data.slug}`;

  return (
    <>
      <EntryHero
        breadcrumb={[
          { label: copy.breadcrumbHome, href: `/${l}` },
          { label: tNav('realisations'), href: collectionPath(l, 'realisations') },
          { label: entry.data.title },
        ]}
        breadcrumbLabel={tA11y('breadcrumb')}
        eyebrow={sectorTitle}
        title={entry.data.title}
        lead={entry.data.summary}
        image={entry.data.image}
        imageAlt={entry.data.imageAlt}
        demo={entry.data.demo}
        meta={[
          { label: copy.metaLabels.sector, value: sectorTitle },
          { label: copy.metaLabels.duration, value: entry.data.duration },
          { label: copy.metaLabels.team, value: entry.data.team },
        ]}
      />

      <Section>
        <Container>
          <div className="grid gap-10 lg:grid-cols-[minmax(0,1.55fr)_minmax(0,1fr)] lg:gap-12">
            <div>
              <span className="eyebrow">{copy.detail.storyEyebrow}</span>
              <div className="mt-6">
                <CaseStory entry={entry} copy={copy.detail} />
              </div>
            </div>
            <CaseAside
              entry={entry}
              sector={{ title: sectorTitle, href: sectorHref }}
              copy={copy.detail}
              cta={{ label: tNav('cta'), href: contactHref }}
            />
          </div>
        </Container>
      </Section>

      {entry.data.results.length > 0 ? (
        <StatsBand
          eyebrow={copy.detail.resultsEyebrow}
          title={copy.detail.resultsTitle}
          accent={copy.detail.resultsAccent}
          body={copy.detail.resultsBody}
          stats={entry.data.results.map((result) => ({
            icon: 'trending-up',
            value: result.value,
            label: result.label,
          }))}
          demo={entry.data.demo}
        />
      ) : null}

      <RelatedCases
        entries={related.slice(0, 3)}
        locale={l}
        copy={copy.detail}
        allHref={collectionPath(l, 'realisations')}
      />

      <CtaBand
        title={copy.cta.title}
        accent={copy.cta.accent}
        body={copy.cta.body}
        ctaLabel={copy.cta.label}
        ctaHref={contactHref}
        secondary={{
          label: copy.cta.secondary.label,
          href: `/${l}${copy.cta.secondary.href}`,
        }}
      />

      <JsonLdScript
        data={breadcrumbJsonLd(
          [
            { name: copy.breadcrumbHome, path: '/' },
            { name: tNav('realisations'), path: sectionsPath },
            { name: entry.data.title, path: detailPath },
          ],
          l,
        )}
      />
    </>
  );
}
