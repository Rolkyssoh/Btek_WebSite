import { LOCALES, type Locale } from '@/content/schema';

/**
 * Correspondance de routes entre langues — partie *isomorphe* (importable côté
 * client, sans accès au système de fichiers).
 *
 * Clés et valeurs sont des chemins complets préfixés par la langue, par
 * exemple `/fr/secteurs/sante` → `/en/industries/healthcare`.
 */
export type AlternateMap = Record<string, string>;

/** Chemin canonique complet d'une route localisée. */
export function localizedPath(locale: Locale, path: string): string {
  const normalized = path.startsWith('/') ? path : `/${path}`;
  return normalized === '/' ? `/${locale}` : `/${locale}${normalized}`;
}

export function localeFromPath(pathname: string): Locale {
  const segment = pathname.split('/')[1];
  return LOCALES.includes(segment as Locale) ? (segment as Locale) : 'fr';
}

/** Chemin de la page équivalente dans l'autre langue. */
export function switchLocalePath(pathname: string, alternates: AlternateMap): string {
  const current = localeFromPath(pathname);
  const target = current === 'fr' ? 'en' : 'fr';
  const translated = alternates[pathname];
  if (translated) return translated;
  const stripped = pathname.replace(/^\/(fr|en)/, '') || '/';
  return localizedPath(target, stripped);
}
