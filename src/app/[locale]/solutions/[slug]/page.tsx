import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { hasLocale } from 'next-intl';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { notFound } from 'next/navigation';
import type { Locale } from '@/content/schema';
import { getCollection, getDetailParams, getEntry, getTranslation } from '@/content';
import { solutionsCopy } from '@/content/pages/solutions';
import { routing } from '@/i18n/routing';
import { pagePaths } from '@/lib/page-paths';
import { collectionPath } from '@/lib/paths';
import { buildMetadata, breadcrumbJsonLd, JsonLdScript } from '@/lib/seo';
import { EntryHero } from '@/components/content/entry-hero';
import { MdxContent } from '@/components/content/mdx-content';
import { Section, Container } from '@/components/ui/section';
import { Button } from '@/components/ui/button';
import { StatusBadge } from '@/components/ui/badge';
import { CtaBand } from '@/components/sections/cta-band';
import {
  SolutionOverview,
  SolutionMaturityAside,
  RelatedSolutions,
} from '@/components/sections/solutions/solution-sections';

export function generateStaticParams() {
  return getDetailParams('solutions');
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
  const entry = getEntry('solutions', l, slug);
  if (!entry) return {};

  const translation = getTranslation(entry, l === 'fr' ? 'en' : 'fr');
  const frSlug = l === 'fr' ? entry.data.slug : (translation?.data.slug ?? entry.data.slug);
  const enSlug = l === 'en' ? entry.data.slug : (translation?.data.slug ?? entry.data.slug);

  return buildMetadata({
    locale: l,
    title: withoutBrand(entry.data.seo.title ?? entry.data.title),
    description: entry.data.seo.description ?? entry.data.summary,
    paths: { fr: `/solutions/${frSlug}`, en: `/solutions/${enSlug}` },
    image: entry.data.image,
  });
}

export default async function SolutionDetailPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  const l = locale as Locale;
  setRequestLocale(l);

  const entry = getEntry('solutions', l, slug);
  if (!entry) notFound();

  const copy = solutionsCopy[l];
  const tNav = await getTranslations({ locale: l, namespace: 'nav' });
  const tA11y = await getTranslations({ locale: l, namespace: 'a11y' });
  const tActions = await getTranslations({ locale: l, namespace: 'actions' });

  const related = getCollection('solutions', l)
    .filter((candidate) => candidate.data.slug !== entry.data.slug)
    .slice(0, 3);

  const contactHref = `/${l}/contact`;
  const sectionsPath = pagePaths.solutions[l];
  const detailPath = `${sectionsPath}/${entry.data.slug}`;

  return (
    <>
      <EntryHero
        breadcrumb={[
          { label: copy.breadcrumbHome, href: `/${l}` },
          { label: tNav('solutions'), href: collectionPath(l, 'solutions') },
          { label: entry.data.title },
        ]}
        breadcrumbLabel={tA11y('breadcrumb')}
        eyebrow={tNav('solutions')}
        title={entry.data.title}
        lead={entry.data.summary}
        image={entry.data.image}
        imageAlt={entry.data.imageAlt}
        meta={[
          {
            label: copy.detail.metaStatus,
            value: <StatusBadge status={entry.data.status} locale={locale} />,
          },
        ]}
        actions={
          <Button asChild size="md">
            <Link href={contactHref}>
              {entry.data.ctaLabel}
              <ArrowUpRight className="size-4" aria-hidden="true" />
            </Link>
          </Button>
        }
      />

      <SolutionOverview entry={entry} copy={copy.detail} />

      <Section tone="alt">
        <Container>
          <div className="grid gap-8 lg:grid-cols-[minmax(0,1.55fr)_minmax(0,1fr)] lg:gap-12">
            <div className="card-surface p-6 md:p-8">
              <span className="eyebrow">{copy.detail.overviewEyebrow}</span>
              <MdxContent
                source={entry.body}
                className="prose-content mt-4 [&>h2:first-child]:mt-0"
              />
            </div>
            <SolutionMaturityAside
              entry={entry}
              copy={copy.detail}
              demoHref={contactHref}
              locale={locale}
            />
          </div>
        </Container>
      </Section>

      <RelatedSolutions
        entries={related}
        locale={l}
        copy={copy.detail}
        allHref={collectionPath(l, 'solutions')}
      />

      <CtaBand
        title={copy.cta.title}
        accent={copy.cta.accent}
        body={copy.cta.body}
        ctaLabel={tActions('requestDemo')}
        ctaHref={contactHref}
      />

      <JsonLdScript
        data={breadcrumbJsonLd(
          [
            { name: copy.breadcrumbHome, path: '/' },
            { name: tNav('solutions'), path: sectionsPath },
            { name: entry.data.title, path: detailPath },
          ],
          l,
        )}
      />
    </>
  );
}
