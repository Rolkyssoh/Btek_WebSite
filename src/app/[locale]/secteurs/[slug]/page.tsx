import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { hasLocale } from 'next-intl';
import { ArrowUpRight } from 'lucide-react';
import { routing } from '@/i18n/routing';
import { getByTranslationKey, getDetailParams, getEntry } from '@/content';
import type { ContentEntry, Locale } from '@/content/schema';
import { secteursCopy } from '@/content/pages/secteurs';
import { collectionPath, entryPath } from '@/lib/paths';
import { href, pagePaths } from '@/lib/page-paths';
import { breadcrumbJsonLd, buildMetadata, JsonLdScript } from '@/lib/seo';
import { EntryHero } from '@/components/content/entry-hero';
import { MdxContent } from '@/components/content/mdx-content';
import { CtaBand } from '@/components/sections/cta-band';
import { Button } from '@/components/ui/button';
import { Icon, hasIcon } from '@/components/ui/icon';
import { Section, Container, SectionHeading } from '@/components/ui/section';

export const dynamicParams = false;

const USE_CASE_ICONS = ['workflow', 'layers', 'trending-up'] as const;

export function generateStaticParams() {
  return getDetailParams('secteurs');
}

function formatDate(locale: Locale, iso: string): string {
  return new Intl.DateTimeFormat(locale === 'fr' ? 'fr-FR' : 'en-GB', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(new Date(`${iso}T00:00:00Z`));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale: localeParam, slug } = await params;
  const locale: Locale = localeParam === 'en' ? 'en' : 'fr';
  const entry = getEntry('secteurs', locale, slug);
  if (!entry) return {};

  const fr = getByTranslationKey('secteurs', 'fr', entry.data.translationKey) ?? entry;
  const en = getByTranslationKey('secteurs', 'en', entry.data.translationKey) ?? entry;
  const seoTitle = entry.data.seo?.title?.replace(/\s*[—|]\s*Af-consulting\s*$/, '');

  return buildMetadata({
    locale,
    title: seoTitle ?? entry.data.title,
    description: entry.data.seo?.description ?? entry.data.summary,
    paths: {
      fr: `${pagePaths.secteurs.fr}/${fr.data.slug}`,
      en: `${pagePaths.secteurs.en}/${en.data.slug}`,
    },
  });
}

export default async function SecteurDetailPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale: localeParam, slug } = await params;
  if (!hasLocale(routing.locales, localeParam)) notFound();
  setRequestLocale(localeParam);

  const locale = localeParam as Locale;
  const entry = getEntry('secteurs', locale, slug);
  if (!entry) notFound();

  const pageCopy = secteursCopy[locale];
  const copy = pageCopy.detail;
  const base = `/${locale}`;

  const [tA11y, tNav] = await Promise.all([
    getTranslations({ locale, namespace: 'a11y' }),
    getTranslations({ locale, namespace: 'nav' }),
  ]);

  const relatedExpertises = entry.data.relatedExpertises
    .map((key) => getByTranslationKey('expertises', locale, key))
    .filter((item): item is ContentEntry<'expertises'> => item !== undefined);

  const updated = entry.data.updatedAt ? formatDate(locale, entry.data.updatedAt) : undefined;

  const meta = [
    ...(relatedExpertises.length > 0
      ? [
          {
            label: copy.meta.expertises,
            value: relatedExpertises.map((expertise) => expertise.data.title).join(' · '),
          },
        ]
      : []),
    ...(updated ? [{ label: copy.meta.updated, value: updated }] : []),
  ];

  const breadcrumb = [
    { label: pageCopy.breadcrumbHome, href: base },
    { label: copy.breadcrumbCollection, href: collectionPath(locale, 'secteurs') },
    { label: entry.data.title },
  ];

  return (
    <>
      <JsonLdScript
        data={breadcrumbJsonLd(
          [
            { name: pageCopy.breadcrumbHome, path: '/' },
            { name: tNav('secteurs'), path: pagePaths.secteurs[locale] },
            {
              name: entry.data.title,
              path: `${pagePaths.secteurs[locale]}/${entry.data.slug}`,
            },
          ],
          locale,
        )}
      />

      <EntryHero
        breadcrumb={breadcrumb}
        breadcrumbLabel={tA11y('breadcrumb')}
        eyebrow={copy.eyebrow}
        title={entry.data.title}
        lead={entry.data.summary}
        image={entry.data.image}
        imageAlt={entry.data.imageAlt}
        demo={entry.data.demo}
        meta={meta}
        actions={
          <>
            <Button asChild size="lg">
              <Link href={`${base}${copy.primary.href}`}>
                {copy.primary.label}
                <ArrowUpRight className="size-4" aria-hidden="true" />
              </Link>
            </Button>
            <Button asChild variant="secondary" size="lg">
              <Link href={`${base}${copy.secondary.href}`}>{copy.secondary.label}</Link>
            </Button>
          </>
        }
      />

      <Section>
        <Container>
          <div className="grid gap-8 lg:grid-cols-[0.85fr_1.15fr] lg:items-start">
            <SectionHeading
              eyebrow={copy.challenges.eyebrow}
              title={copy.challenges.title}
              accent={copy.challenges.accent}
              intro={copy.challenges.intro}
              align="stack"
            />
            <ul className="grid gap-3 sm:grid-cols-2">
              {entry.data.challenges.map((challenge) => (
                <li key={challenge} className="card-surface flex items-start gap-3 p-5">
                  <span
                    className="mt-0.5 inline-flex size-8 shrink-0 items-center justify-center rounded-lg bg-terracotta/12 text-terracotta-deep"
                    aria-hidden="true"
                  >
                    <Icon name="zap" className="size-4" />
                  </span>
                  <span className="text-sm leading-relaxed text-ink-soft">{challenge}</span>
                </li>
              ))}
            </ul>
          </div>
        </Container>
      </Section>

      <Section tone="alt">
        <Container>
          <SectionHeading
            eyebrow={copy.useCases.eyebrow}
            title={copy.useCases.title}
            accent={copy.useCases.accent}
            intro={copy.useCases.intro}
          />
          <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {entry.data.useCases.map((useCase, index) => (
              <li key={useCase.title} className="card-surface flex flex-col p-6">
                <span
                  className="inline-flex size-10 items-center justify-center rounded-xl bg-night text-gold"
                  aria-hidden="true"
                >
                  <Icon name={USE_CASE_ICONS[index % USE_CASE_ICONS.length] ?? 'workflow'} className="size-5" />
                </span>
                <h3 className="mt-4 font-display text-lg font-semibold text-ink">
                  {useCase.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{useCase.description}</p>
              </li>
            ))}
          </ul>
        </Container>
      </Section>

      <Section>
        <Container>
          <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:items-start">
            <SectionHeading
              eyebrow={copy.body.eyebrow}
              title={copy.body.title}
              accent={copy.body.accent}
              intro={copy.body.intro}
              align="stack"
            />
            <div className="card-surface p-6 md:p-8">
              <MdxContent
                source={entry.body}
                className="prose-content [&>h2:first-child]:mt-0"
              />
            </div>
          </div>
        </Container>
      </Section>

      {relatedExpertises.length > 0 ? (
        <Section tone="alt">
          <Container>
            <SectionHeading
              eyebrow={copy.relatedExpertises.eyebrow}
              title={copy.relatedExpertises.title}
              accent={copy.relatedExpertises.accent}
              intro={copy.relatedExpertises.intro}
            />
            <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {relatedExpertises.map((expertise) => (
                <li key={expertise.data.slug}>
                  <Link
                    href={entryPath(locale, 'expertises', expertise.data.slug)}
                    className="card-surface card-interactive group flex h-full items-start gap-4 p-5"
                  >
                    <span
                      className="inline-flex size-11 shrink-0 items-center justify-center rounded-xl bg-night text-gold"
                      aria-hidden="true"
                    >
                      <Icon
                        name={hasIcon(expertise.data.icon) ? expertise.data.icon : 'sparkles'}
                        className="size-5"
                      />
                    </span>
                    <span>
                      <span className="block font-display text-base font-semibold leading-snug text-ink group-hover:text-brand">
                        {expertise.data.title}
                      </span>
                      <span className="mt-1 block text-sm leading-relaxed text-muted">
                        {expertise.data.summary}
                      </span>
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </Container>
        </Section>
      ) : null}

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
    </>
  );
}
