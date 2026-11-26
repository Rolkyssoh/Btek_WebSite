import type { Locale } from '@/content/schema';

/**
 * Chemins internes des pages (sans préfixe de langue), utilisés pour le
 * canonical, le hreflang et le fil d'Ariane. Une seule source de vérité pour
 * les deux langues, alignée sur `src/i18n/routing.ts`.
 */
export const pagePaths = {
  home: { fr: '/', en: '/' },
  expertises: { fr: '/expertises', en: '/expertises' },
  secteurs: { fr: '/secteurs', en: '/industries' },
  solutions: { fr: '/solutions', en: '/solutions' },
  realisations: { fr: '/realisations', en: '/case-studies' },
  renfort: { fr: '/renfort-ingenierie', en: '/engineering-staffing' },
  approche: { fr: '/approche', en: '/approach' },
  apropos: { fr: '/a-propos', en: '/about' },
  insights: { fr: '/insights', en: '/insights' },
  contact: { fr: '/contact', en: '/contact' },
  mentionsLegales: { fr: '/mentions-legales', en: '/legal-notice' },
  confidentialite: { fr: '/confidentialite', en: '/privacy' },
} as const;

export type PagePaths = { fr: string; en: string };

export function homePathFor(): PagePaths {
  return pagePaths.home;
}

/** Chemin localisé complet, prêt pour un `href`. */
export function href(locale: Locale, pair: PagePaths): string {
  const path = pair[locale];
  return path === '/' ? `/${locale}` : `/${locale}${path}`;
}
