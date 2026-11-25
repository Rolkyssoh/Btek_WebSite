import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { hasLocale } from 'next-intl';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { notFound } from 'next/navigation';
import type { Locale } from '@/content/schema';
import { getCollection, getDetailParams, getEntry, getTranslation } from '@/content';
import { insightsCopy } from '@/content/pages/insights';
import { routing } from '@/i18n/routing';
import { pagePaths } from '@/lib/page-paths';
import { collectionPath } from '@/lib/paths';
import {
  articleJsonLd,
  breadcrumbJsonLd,
  buildMetadata,
  JsonLdScript,
} from '@/lib/seo';
import { EntryHero } from '@/components/content/entry-hero';
import { MdxContent } from '@/components/content/mdx-content';
import { Section, Container, SectionHeading } from '@/components/ui/section';
import { ArticleCard } from '@/components/sections/cards';
import { CtaBand } from '@/components/sections/cta-band';
import { formatArticleDate } from '@/components/sections/insights/insights-sections';

export function generateStaticParams() {
  return getDetailParams('articles');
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
  const entry = getEntry('articles', l, slug);
  if (!entry) return {};

  const translation = getTranslation(entry, l === 'fr' ? 'en' : 'fr');
  const frSlug = l === 'fr' ? entry.data.slug : (translation?.data.slug ?? entry.data.slug);
  const enSlug = l === 'en' ? entry.data.slug : (translation?.data.slug ?? entry.data.slug);

  return buildMetadata({
    locale: l,
    title: withoutBrand(entry.data.seo.title ?? entry.data.title),
    description: entry.data.seo.description ?? entry.data.summary,
    paths: { fr: `/insights/${frSlug}`, en: `/insights/${enSlug}` },
    image: entry.data.image,
    type: 'article',
    publishedTime: entry.data.date,
  });
}

export default async function ArticlePage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  const l = locale as Locale;
  setRequestLocale(l);

  const entry = getEntry('articles', l, slug);
  if (!entry) notFound();

  const copy = insightsCopy[l];
  const tNav = await getTranslations({ locale: l, namespace: 'nav' });
  const tA11y = await getTranslations({ locale: l, namespace: 'a11y' });

  const related = getCollection('articles', l)
    .filter((candidate) => candidate.data.slug !== entry.data.slug)
    .slice(0, 2);

  const sectionsPath = pagePaths.insights[l];
  const detailPath = `${sectionsPath}/${entry.data.slug}`;
  const date = formatArticleDate(entry.data.date, l);

  return (
    <>
      <EntryHero
        breadcrumb={[
          { label: copy.breadcrumbHome, href: `/${l}` },
          { label: tNav('insights'), href: collectionPath(l, 'articles') },
          { label: entry.data.title },
        ]}
        breadcrumbLabel={tA11y('breadcrumb')}
        eyebrow={entry.data.category}
        title={entry.data.title}
        lead={entry.data.summary}
        image={entry.data.image}
        imageAlt={entry.data.imageAlt}
        demo={entry.data.demo}
        meta={[
          { label: copy.detail.bylineAuthor, value: entry.data.author },
          {
            label: copy.detail.bylineDate,
            value: (
              <time dateTime={entry.data.date}>{date}</time>
            ),
          },
          {
            label: copy.detail.bylineReading,
            value: `${entry.data.readingTime} ${copy.detail.readingUnit}`,
          },
        ]}
      />

      <Section>
        <Container>
          <article className="mx-auto max-w-3xl">
            <MdxContent
              source={entry.body}
              className="prose-content [&>h2:first-child]:mt-0"
            />
          </article>
          <div className="mx-auto mt-10 max-w-3xl border-t border-line pt-6">
            <Link
              href={collectionPath(l, 'articles')}
              className="link-arrow text-sm"
            >
              {tNav('allInsights')}
              <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          </div>
        </Container>
      </Section>

      {related.length > 0 ? (
        <Section tone="alt">
          <Container>
            <SectionHeading
              title={copy.detail.relatedTitle}
              intro={copy.detail.relatedIntro}
              align="stack"
            />
            <div className="mt-10 grid gap-4 md:grid-cols-2">
              {related.map((candidate) => (
                <ArticleCard key={candidate.data.slug} entry={candidate} locale={l} />
              ))}
            </div>
          </Container>
        </Section>
      ) : null}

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
        data={[
          breadcrumbJsonLd(
            [
              { name: copy.breadcrumbHome, path: '/' },
              { name: tNav('insights'), path: sectionsPath },
              { name: entry.data.title, path: detailPath },
            ],
            l,
          ),
          articleJsonLd({
            title: entry.data.title,
            description: entry.data.seo.description ?? entry.data.summary,
            date: entry.data.date,
            author: entry.data.author,
            path: detailPath,
            locale: l,
            image: entry.data.image,
          }),
        ]}
      />
    </>
  );
}
