import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { hasLocale } from 'next-intl';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { ArrowLeft } from 'lucide-react';
import { routing } from '@/i18n/routing';
import { getAllEntries } from '@/content';
import type { Locale } from '@/content/schema';
import { pagePaths } from '@/lib/page-paths';
import { buildMetadata } from '@/lib/seo';
import { MdxContent } from '@/components/content/mdx-content';
import { Section, Container, Eyebrow } from '@/components/ui/section';
import { Button } from '@/components/ui/button';
import { DemoBadge } from '@/components/ui/demo-badge';

const TRANSLATION_KEY = 'confidentialite';

/** Repli si l'entrée de contenu est absente : titre bilingue, page de garde. */
const LEGAL_COPY: Record<Locale, { title: string; description: string }> = {
  fr: {
    title: 'Politique de confidentialité',
    description:
      'Données collectées, finalités, durées de conservation, sous-traitants et droits des personnes : la politique de confidentialité du site Af-consulting.',
  },
  en: {
    title: 'Privacy policy',
    description:
      'Data collected, purposes, retention periods, processors and individual rights: the Af-consulting privacy policy.',
  },
};

function findLegalEntry(locale: Locale) {
  return getAllEntries('legal', locale).find(
    (entry) => entry.data.translationKey === TRANSLATION_KEY,
  );
}

function formatUpdatedAt(value: string | undefined, locale: Locale): string | undefined {
  if (!value) return undefined;
  const date = new Date(`${value}T00:00:00Z`);
  if (Number.isNaN(date.getTime())) return value;
  return date.toLocaleDateString(locale === 'fr' ? 'fr-FR' : 'en-GB', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  });
}

/** Le gabarit racine ajoute déjà « | Af-consulting » au titre. */
function metadataTitle(entryTitle: string | undefined, fallback: string): string {
  if (!entryTitle) return fallback;
  return entryTitle.replace(/\s*\|\s*Af-consulting\s*$/i, '').trim() || fallback;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const localeTyped = locale as Locale;
  const entry = findLegalEntry(localeTyped);
  const copy = LEGAL_COPY[localeTyped] ?? LEGAL_COPY.fr;
  const published = entry !== undefined && !entry.data.draft;

  return buildMetadata({
    locale: localeTyped,
    title: metadataTitle(entry?.data.seo?.title, copy.title),
    description: entry?.data.seo?.description ?? copy.description,
    paths: pagePaths.confidentialite,
    // Page de garde tant que le contenu légal est en brouillon (CDC §14).
    noindex: !published,
  });
}

/** Confidentialité — contenu MDX publié, sinon page de garde noindex. */
export default async function ConfidentialitePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  setRequestLocale(locale);

  const localeTyped = locale as Locale;
  const entry = findLegalEntry(localeTyped);
  const published = entry !== undefined && !entry.data.draft;
  const copy = LEGAL_COPY[localeTyped];
  const tLegal = await getTranslations({ locale, namespace: 'legal' });
  const tFooter = await getTranslations({ locale, namespace: 'footer' });
  const tActions = await getTranslations({ locale, namespace: 'actions' });

  const title = entry?.data.title ?? copy.title;
  const updatedAt = published ? formatUpdatedAt(entry?.data.updatedAt, localeTyped) : undefined;

  return (
    <Section>
      <Container>
        <div className="mx-auto max-w-3xl">
          <Eyebrow>{tFooter('legalTitle')}</Eyebrow>
          <div className="mt-4 flex flex-wrap items-center gap-3">
            <h1 className="display-2 text-ink">{title}</h1>
            {entry?.data.demo ? <DemoBadge /> : null}
          </div>
          {updatedAt ? (
            <p className="mt-3 text-sm text-muted">
              {tLegal('updatedAt')} : <time dateTime={entry?.data.updatedAt}>{updatedAt}</time>
            </p>
          ) : null}

          {published && entry ? (
            <MdxContent source={entry.body} className="prose-content mt-8" />
          ) : (
            <div className="mt-8 space-y-6">
              <div
                role="note"
                className="rounded-2xl border border-gold/40 bg-gold/8 p-6 text-sm leading-relaxed text-ink-soft"
              >
                {tLegal('placeholderNotice')}
              </div>
              <div className="flex flex-wrap items-center gap-3">
                <Button asChild>
                  <Link href={`/${locale}/contact`}>{tActions('contact')}</Link>
                </Button>
              </div>
            </div>
          )}

          <p className="mt-10 border-t border-line pt-6">
            <Link href={`/${locale}`} className="link-arrow text-sm">
              <ArrowLeft className="size-4" aria-hidden="true" />
              {tLegal('back')}
            </Link>
          </p>
        </div>
      </Container>
    </Section>
  );
}
