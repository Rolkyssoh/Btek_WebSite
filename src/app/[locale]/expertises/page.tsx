import type { Metadata } from 'next';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { notFound } from 'next/navigation';
import { hasLocale } from 'next-intl';
import { routing } from '@/i18n/routing';
import { getCollection } from '@/content';
import type { Locale } from '@/content/schema';
import { expertisesCopy } from '@/content/pages/expertises';
import { href, pagePaths } from '@/lib/page-paths';
import { breadcrumbJsonLd, buildMetadata, JsonLdScript } from '@/lib/seo';
import { PageHero } from '@/components/sections/page-hero';
import { CtaBand, ProcessSteps } from '@/components/sections/cta-band';
import { ValeurBand } from '@/components/sections/expertises/valeur-band';
import { ExpertiseCard } from '@/components/sections/cards';
import { Section, Container, SectionHeading } from '@/components/ui/section';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const safeLocale: Locale = locale === 'en' ? 'en' : 'fr';
  const copy = expertisesCopy[safeLocale];

  return buildMetadata({
    locale: safeLocale,
    title: copy.meta.title,
    description: copy.meta.description,
    paths: pagePaths.expertises,
  });
}

export default async function ExpertisesPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: localeParam } = await params;
  if (!hasLocale(routing.locales, localeParam)) notFound();
  setRequestLocale(localeParam);

  const locale = localeParam as Locale;
  const copy = expertisesCopy[locale];
  const tNav = await getTranslations({ locale, namespace: 'nav' });
  const base = `/${locale}`;
  const entries = getCollection('expertises', locale);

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

      <Section id="expertises">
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
                <ExpertiseCard key={entry.data.slug} entry={entry} locale={locale} />
              ))}
            </div>
          ) : null}
        </Container>
      </Section>

      <ValeurBand
        eyebrow={copy.value.eyebrow}
        title={copy.value.title}
        accent={copy.value.accent}
        items={copy.value.items}
      />

      <Section>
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
            { name: tNav('expertises'), path: pagePaths.expertises[locale] },
          ],
          locale,
        )}
      />
    </>
  );
}
