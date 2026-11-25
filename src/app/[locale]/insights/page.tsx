import type { Metadata } from 'next';
import { hasLocale } from 'next-intl';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { notFound } from 'next/navigation';
import type { Locale } from '@/content/schema';
import { getCollection } from '@/content';
import { insightsCopy } from '@/content/pages/insights';
import { routing } from '@/i18n/routing';
import { pagePaths } from '@/lib/page-paths';
import { buildMetadata, breadcrumbJsonLd, JsonLdScript } from '@/lib/seo';
import { PageHero } from '@/components/sections/page-hero';
import { Section, Container, SectionHeading } from '@/components/ui/section';
import { ArticleCard } from '@/components/sections/cards';
import { CtaBand } from '@/components/sections/cta-band';
import { FeaturedArticle } from '@/components/sections/insights/insights-sections';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const l = (hasLocale(routing.locales, locale) ? locale : routing.defaultLocale) as Locale;
  const copy = insightsCopy[l];

  return buildMetadata({
    locale: l,
    title: copy.meta.title,
    description: copy.meta.description,
    paths: pagePaths.insights,
  });
}

export default async function InsightsPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  const l = locale as Locale;
  setRequestLocale(l);

  const copy = insightsCopy[l];
  const tNav = await getTranslations({ locale: l, namespace: 'nav' });

  const articles = [...getCollection('articles', l)].sort((a, b) =>
    b.data.date.localeCompare(a.data.date),
  );
  const [featured, ...rest] = articles;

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

      {featured ? (
        <Section>
          <Container>
            <SectionHeading
              eyebrow={copy.list.featuredEyebrow}
              title={copy.list.featuredTitle}
              align="stack"
            />
            <div className="mt-8">
              <FeaturedArticle entry={featured} locale={l} copy={copy} />
            </div>
          </Container>
        </Section>
      ) : null}

      {rest.length > 0 ? (
        <Section tone="alt">
          <Container>
            <SectionHeading
              eyebrow={copy.list.allEyebrow}
              title={copy.list.allTitle}
              accent={copy.list.allAccent}
              intro={copy.list.allIntro}
            />
            <div className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {rest.map((entry) => (
                <ArticleCard key={entry.data.slug} entry={entry} locale={l} />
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
        data={breadcrumbJsonLd(
          [
            { name: copy.breadcrumbHome, path: '/' },
            { name: tNav('insights'), path: pagePaths.insights[l] },
          ],
          l,
        )}
      />
    </>
  );
}
