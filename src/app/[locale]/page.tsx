import type { Metadata } from 'next';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { notFound } from 'next/navigation';
import { hasLocale } from 'next-intl';
import { routing } from '@/i18n/routing';
import type { Locale } from '@/content/schema';
import { homeCopy } from '@/content/pages/home';
import { homePathFor } from '@/lib/page-paths';
import { buildMetadata } from '@/lib/seo';
import { HomeHero, ValueBand } from '@/components/sections/home/home-hero';
import {
  JourneyBand,
  EngagementsBand,
  AfricaBand,
  PovBand,
  StaffingTeaser,
} from '@/components/sections/home/cabinet-bands';
import {
  ExpertisesSection,
  SecteursSection,
  SolutionsSection,
  CasesSection,
  InsightsSection,
} from '@/components/sections/home/home-sections';
import { CtaBand } from '@/components/sections/cta-band';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale: locale as Locale, namespace: 'meta' });
  return buildMetadata({
    locale: locale as Locale,
    title: `${t('siteName')} — Conseil et ingénierie, de la décision à la production`,
    description: t('defaultDescription'),
    paths: homePathFor(),
  });
}

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  setRequestLocale(locale);
  const copy = homeCopy[locale as Locale];

  return (
    <>
      <HomeHero locale={locale as Locale} copy={copy} />
      <ValueBand copy={copy} />
      <JourneyBand copy={copy} locale={locale as Locale} />
      <ExpertisesSection locale={locale as Locale} copy={copy} />
      <StaffingTeaser locale={locale as Locale} copy={copy} />
      <SecteursSection locale={locale as Locale} copy={copy} />
      <SolutionsSection locale={locale as Locale} copy={copy} />
      <CasesSection locale={locale as Locale} copy={copy} />
      <EngagementsBand copy={copy} />
      <AfricaBand copy={copy} locale={locale as Locale} />
      <PovBand copy={copy} locale={locale as Locale} />
      <InsightsSection locale={locale as Locale} copy={copy} />
      <CtaBand
        title={copy.cta.title}
        accent={copy.cta.accent}
        body={copy.cta.body}
        ctaLabel={copy.cta.label}
        ctaHref={`/${locale}/contact`}
        secondary={{
          label: copy.cta.secondary.label,
          href: `/${locale}${copy.cta.secondary.href}`,
        }}
      />
    </>
  );
}
