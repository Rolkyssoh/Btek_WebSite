import { defineRouting } from 'next-intl/routing';

/**
 * Routage bilingue — CDC §3 : « équivalents anglais sous /en avec slugs traduits
 * et correspondance explicite ». La racine redirige vers la langue par défaut (FR).
 *
 * Les segments statiques sont traduits (`/secteurs` ↔ `/industries`) ; les slugs
 * des fiches proviennent du contenu (`translationKey` + `slug` par langue).
 */
export const routing = defineRouting({
  locales: ['fr', 'en'],
  defaultLocale: 'fr',
  localePrefix: 'always',
  pathnames: {
    '/': '/',
    '/expertises': '/expertises',
    '/expertises/[slug]': { fr: '/expertises/[slug]', en: '/expertises/[slug]' },
    '/secteurs': { fr: '/secteurs', en: '/industries' },
    '/secteurs/[slug]': { fr: '/secteurs/[slug]', en: '/industries/[slug]' },
    '/solutions': '/solutions',
    '/solutions/[slug]': { fr: '/solutions/[slug]', en: '/solutions/[slug]' },
    '/realisations': { fr: '/realisations', en: '/case-studies' },
    '/realisations/[slug]': { fr: '/realisations/[slug]', en: '/case-studies/[slug]' },
    '/renfort-ingenierie': { fr: '/renfort-ingenierie', en: '/engineering-staffing' },
    '/approche': { fr: '/approche', en: '/approach' },
    '/a-propos': { fr: '/a-propos', en: '/about' },
    '/insights': '/insights',
    '/insights/[slug]': { fr: '/insights/[slug]', en: '/insights/[slug]' },
    '/contact': '/contact',
    '/mentions-legales': { fr: '/mentions-legales', en: '/legal-notice' },
    '/confidentialite': { fr: '/confidentialite', en: '/privacy' },
  },
});

export type AppLocale = (typeof routing.locales)[number];
export type AppPathname = keyof typeof routing.pathnames;
