import type { Metadata } from 'next';
import { hasLocale } from 'next-intl';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { notFound } from 'next/navigation';
import type { Locale } from '@/content/schema';
import { getCollection } from '@/content';
import { solutionsCopy } from '@/content/pages/solutions';
import { routing } from '@/i18n/routing';
import { pagePaths } from '@/lib/page-paths';
import { buildMetadata, breadcrumbJsonLd, JsonLdScript } from '@/lib/seo';
import { PageHero } from '@/components/sections/page-hero';
import { Section, Container, SectionHeading } from '@/components/ui/section';
import { SolutionCard } from '@/components/sections/cards';
import { StatsBand, CtaBand } from '@/components/sections/cta-band';
import { CustomDevelopmentBand } from '@/components/sections/solutions/custom-development-band';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const l = hasLocale(routing.locales, locale) ? locale : routing.defaultLocale;
  const copy = solutionsCopy[l];

  return buildMetadata({
    locale: l,
    title: copy.meta.title,
    description: copy.meta.description,
    paths: pagePaths.solutions,
  });
}

export default async function SolutionsPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  const l = locale as Locale;
  setRequestLocale(l);

  const copy = solutionsCopy[l];
  const tNav = await getTranslations({ locale: l, namespace: 'nav' });
  const solutions = getCollection('solutions', l);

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
          <SectionHeading
            eyebrow={copy.products.eyebrow}
            title={copy.products.title}
            accent={copy.products.accent}
            intro={copy.products.intro}
          />
          <div className="mt-10 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {solutions.map((entry) => (
              <SolutionCard key={entry.data.slug} entry={entry} locale={l} />
            ))}
          </div>
        </Container>
      </Section>

      <StatsBand
        eyebrow={copy.impact.eyebrow}
        title={copy.impact.title}
        accent={copy.impact.accent}
        body={copy.impact.body}
        stats={copy.impact.stats}
      />

      <CustomDevelopmentBand copy={copy.custom} href={`/${l}${copy.custom.cta.href}`} />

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
            { name: tNav('solutions'), path: pagePaths.solutions[l] },
          ],
          l,
        )}
      />
    </>
  );
}
