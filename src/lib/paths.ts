import type { CollectionName, Locale } from '@/content/schema';

/** Segments de route par collection (CDC §3 : slugs de section traduits). */
export const sectionSegments: Record<
  Exclude<CollectionName, 'legal'>,
  Record<Locale, string>
> = {
  expertises: { fr: 'expertises', en: 'expertises' },
  secteurs: { fr: 'secteurs', en: 'industries' },
  solutions: { fr: 'solutions', en: 'solutions' },
  realisations: { fr: 'realisations', en: 'case-studies' },
  articles: { fr: 'insights', en: 'insights' },
};

export function collectionPath(locale: Locale, collection: Exclude<CollectionName, 'legal'>): string {
  return `/${locale}/${sectionSegments[collection][locale]}`;
}

export function entryPath(
  locale: Locale,
  collection: Exclude<CollectionName, 'legal'>,
  slug: string,
): string {
  return `${collectionPath(locale, collection)}/${slug}`;
}

/** Page légale (non traduite en collection, routée par slug de contenu). */
export function legalPath(locale: Locale, kind: 'mentions-legales' | 'confidentialite'): string {
  const map = {
    fr: { 'mentions-legales': '/mentions-legales', confidentialite: '/confidentialite' },
    en: { 'mentions-legales': '/legal-notice', confidentialite: '/privacy' },
  } as const;
  return `/${locale}${map[locale][kind]}`;
}

export function localeHome(locale: Locale): string {
  return `/${locale}`;
}
