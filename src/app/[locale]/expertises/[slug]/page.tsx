import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { hasLocale } from 'next-intl';
import { ArrowUpRight } from 'lucide-react';
import { routing } from '@/i18n/routing';
import { getByTranslationKey, getDetailParams, getEntry } from '@/content';
import type { ContentEntry, Locale } from '@/content/schema';
import { expertisesCopy } from '@/content/pages/expertises';
import { collectionPath, entryPath } from '@/lib/paths';
import { href, pagePaths } from '@/lib/page-paths';
import { breadcrumbJsonLd, buildMetadata, JsonLdScript } from '@/lib/seo';
import { EntryHero } from '@/components/content/entry-hero';
import { MdxContent } from '@/components/content/mdx-content';
import { CaseCard } from '@/components/sections/cards';
import { CheckList, CtaBand } from '@/components/sections/cta-band';
import { Button } from '@/components/ui/button';
import { Icon, hasIcon } from '@/components/ui/icon';
import { Section, Container, SectionHeading } from '@/components/ui/section';

export const dynamicParams = false;

export function generateStaticParams() {
  return getDetailParams('expertises');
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
  const entry = getEntry('expertises', locale, slug);
  if (!entry) return {};

  const fr = getByTranslationKey('expertises', 'fr', entry.data.translationKey) ?? entry;
  const en = getByTranslationKey('expertises', 'en', entry.data.translationKey) ?? entry;
  const seoTitle = entry.data.seo?.title?.replace(/\s*[—|]\s*Af-consulting\s*$/, '');

  return buildMetadata({
    locale,
    title: seoTitle ?? entry.data.title,
    description: entry.data.seo?.description ?? entry.data.summary,
    paths: {
      fr: `/expertises/${fr.data.slug}`,
      en: `/expertises/${en.data.slug}`,
    },
  });
}

export default async function ExpertiseDetailPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale: localeParam, slug } = await params;
  if (!hasLocale(routing.locales, localeParam)) notFound();
  setRequestLocale(localeParam);

  const locale = localeParam as Locale;
  const entry = getEntry('expertises', locale, slug);
  if (!entry) notFound();

  const pageCopy = expertisesCopy[locale];
  const copy = pageCopy.detail;
  const base = `/${locale}`;

  const [tA11y, tNav] = await Promise.all([
    getTranslations({ locale, namespace: 'a11y' }),
    getTranslations({ locale, namespace: 'nav' }),
  ]);

  const relatedSecteurs = entry.data.relatedSecteurs
    .map((key) => getByTranslationKey('secteurs', locale, key))
    .filter((item): item is ContentEntry<'secteurs'> => item !== undefined);

  const relatedRealisations = entry.data.relatedRealisations
    .map((key) => getByTranslationKey('realisations', locale, key))
    .filter((item): item is ContentEntry<'realisations'> => item !== undefined);

  const updated = entry.data.updatedAt ? formatDate(locale, entry.data.updatedAt) : undefined;

  const meta = [
    ...(relatedSecteurs.length > 0
      ? [
          {
            label: copy.meta.secteurs,
            value: relatedSecteurs.map((secteur) => secteur.data.title).join(' · '),
          },
        ]
      : []),
    ...(updated ? [{ label: copy.meta.updated, value: updated }] : []),
  ];

  const breadcrumb = [
    { label: pageCopy.breadcrumbHome, href: base },
    { label: copy.breadcrumbCollection, href: collectionPath(locale, 'expertises') },
    { label: entry.data.title },
  ];

  return (
    <>
      <JsonLdScript
        data={breadcrumbJsonLd(
          [
            { name: pageCopy.breadcrumbHome, path: '/' },
            { name: tNav('expertises'), path: pagePaths.expertises[locale] },
            {
              name: entry.data.title,
              path: `${pagePaths.expertises[locale]}/${entry.data.slug}`,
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
              eyebrow={copy.problem.eyebrow}
              title={copy.problem.title}
              accent={copy.problem.accent}
              align="stack"
            />
            <p className="lead rule-left">{entry.data.problem}</p>
          </div>
        </Container>
      </Section>

      <Section tone="alt">
        <Container>
          <div className="grid gap-6 lg:grid-cols-2">
            <div className="card-surface p-6 md:p-8">
              <span className="eyebrow">{copy.services.eyebrow}</span>
              <h2 className="display-3 mt-4 text-ink">
                {copy.services.title}{' '}
                <span className="text-brand">{copy.services.accent}</span>
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-muted">{copy.services.intro}</p>
              <CheckList className="mt-5" items={entry.data.services} />
            </div>
            <div className="card-surface p-6 md:p-8">
              <span className="eyebrow">{copy.benefits.eyebrow}</span>
              <h2 className="display-3 mt-4 text-ink">
                {copy.benefits.title}{' '}
                <span className="text-brand">{copy.benefits.accent}</span>
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-muted">{copy.benefits.intro}</p>
              <CheckList className="mt-5" items={entry.data.benefits} />
            </div>
          </div>
        </Container>
      </Section>

      <Section>
        <Container>
          <SectionHeading
            eyebrow={copy.deliverables.eyebrow}
            title={copy.deliverables.title}
            accent={copy.deliverables.accent}
            intro={copy.deliverables.intro}
          />
          <ol className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {entry.data.deliverables.map((item, index) => (
              <li key={item} className="card-surface flex items-start gap-3 p-5">
                <span className="font-display text-lg font-semibold leading-none text-brand">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <span className="text-sm leading-relaxed text-ink-soft">{item}</span>
              </li>
            ))}
          </ol>
        </Container>
      </Section>

      <Section tone="alt">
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

      {relatedSecteurs.length > 0 ? (
        <Section>
          <Container>
            <SectionHeading
              eyebrow={copy.relatedSecteurs.eyebrow}
              title={copy.relatedSecteurs.title}
              accent={copy.relatedSecteurs.accent}
              intro={copy.relatedSecteurs.intro}
            />
            <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {relatedSecteurs.map((secteur) => (
                <li key={secteur.data.slug}>
                  <Link
                    href={entryPath(locale, 'secteurs', secteur.data.slug)}
                    className="card-surface card-interactive group flex h-full items-start gap-4 p-5"
                  >
                    <span
                      className="inline-flex size-11 shrink-0 items-center justify-center rounded-xl bg-night text-gold"
                      aria-hidden="true"
                    >
                      <Icon
                        name={hasIcon(secteur.data.icon) ? secteur.data.icon : 'building-2'}
                        className="size-5"
                      />
                    </span>
                    <span>
                      <span className="block font-display text-base font-semibold leading-snug text-ink group-hover:text-brand">
                        {secteur.data.title}
                      </span>
                      <span className="mt-1 block text-sm leading-relaxed text-muted">
                        {secteur.data.summary}
                      </span>
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </Container>
        </Section>
      ) : null}

      {relatedRealisations.length > 0 ? (
        <Section tone="alt">
          <Container>
            <SectionHeading
              eyebrow={copy.relatedRealisations.eyebrow}
              title={copy.relatedRealisations.title}
              accent={copy.relatedRealisations.accent}
              intro={copy.relatedRealisations.intro}
            />
            <div className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {relatedRealisations.map((realisation) => (
                <CaseCard
                  key={realisation.data.slug}
                  entry={realisation}
                  locale={locale}
                />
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
        ctaHref={href(locale, pagePaths.contact)}
        secondary={{
          label: copy.cta.secondary.label,
          href: `${base}${copy.cta.secondary.href}`,
        }}
      />
    </>
  );
}
