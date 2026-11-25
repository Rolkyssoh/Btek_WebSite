import type { Metadata } from 'next';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { notFound } from 'next/navigation';
import { hasLocale } from 'next-intl';
import { routing } from '@/i18n/routing';
import { getCollection } from '@/content';
import type { Locale } from '@/content/schema';
import { secteursCopy } from '@/content/pages/secteurs';
import { href, pagePaths } from '@/lib/page-paths';
import { breadcrumbJsonLd, buildMetadata, JsonLdScript } from '@/lib/seo';
import { PageHero } from '@/components/sections/page-hero';
import { CtaBand } from '@/components/sections/cta-band';
import { SecteurCard } from '@/components/sections/cards';
import { OpportunitesBand } from '@/components/sections/secteurs/opportunites-band';
import { SurMesureBand } from '@/components/sections/secteurs/sur-mesure-band';
import { Section, Container, SectionHeading } from '@/components/ui/section';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const safeLocale: Locale = locale === 'en' ? 'en' : 'fr';
  const copy = secteursCopy[safeLocale];

  return buildMetadata({
    locale: safeLocale,
    title: copy.meta.title,
    description: copy.meta.description,
    paths: pagePaths.secteurs,
  });
}

export default async function SecteursPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: localeParam } = await params;
  if (!hasLocale(routing.locales, localeParam)) notFound();
  setRequestLocale(localeParam);

  const locale = localeParam as Locale;
  const copy = secteursCopy[locale];
  const tNav = await getTranslations({ locale, namespace: 'nav' });
  const base = `/${locale}`;
  const entries = getCollection('secteurs', locale);

  const opportunites = copy.opportunities.stats.filter((stat) =>
    entries.some((entry) => entry.data.translationKey === stat.key),
  );

  return (
    <>
      <PageHero
        eyebrow={copy.hero.eyebrow}
        title={copy.hero.title}
        accent={copy.hero.accent}
        lead={copy.hero.lead}
        primary={{ label: copy.hero.primary.label, href: `${base}${copy.hero.primary.href}` }}
        secondary={{
          label: copy.hero.secondary.label,
          href: `${base}${copy.hero.secondary.href}`,
        }}
      />

      <Section>
        <Container>
          <SectionHeading
            eyebrow={copy.list.eyebrow}
            title={copy.list.title}
            accent={copy.list.accent}
            intro={copy.list.intro}
          />
          {entries.length > 0 ? (
            <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {entries.map((entry) => (
                <SecteurCard
                  key={entry.data.slug}
                  entry={entry}
                  locale={locale}
                  detailed
                  labels={copy.list.cardLabels}
                />
              ))}
            </div>
          ) : null}
        </Container>
      </Section>

      <OpportunitesBand
        eyebrow={copy.opportunities.eyebrow}
        title={copy.opportunities.title}
        accent={copy.opportunities.accent}
        body={copy.opportunities.body}
        stats={opportunites}
      />

      <SurMesureBand
        eyebrow={copy.approach.eyebrow}
        title={copy.approach.title}
        accent={copy.approach.accent}
        body={copy.approach.body}
        items={copy.approach.items}
        ctaLabel={copy.approach.ctaLabel}
        ctaHref={`${base}${copy.approach.ctaHref}`}
      />

      <CtaBand
        title={copy.cta.title}
        accent={copy.cta.accent}
        body={copy.cta.body}
        ctaLabel={copy.cta.label}
        ctaHref={href(locale, pagePaths.contact)}
        secondary={{
          label: copy.cta.secondary.label,
          href: `${base}${copy.cta.secondary.href}`,
        }}
      />

      <JsonLdScript
        data={breadcrumbJsonLd(
          [
            { name: copy.breadcrumbHome, path: '/' },
            { name: tNav('secteurs'), path: pagePaths.secteurs[locale] },
          ],
          locale,
        )}
      />
    </>
  );
}
