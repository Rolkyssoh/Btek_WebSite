import type { MetadataRoute } from 'next';
import { COLLECTIONS, LOCALES, type Locale } from '@/content/schema';
import { getCollection, getTranslation } from '@/content';
import { pagePaths } from '@/lib/page-paths';
import { sectionSegments } from '@/lib/paths';
import { SITE_URL } from '@/lib/seo';

/**
 * Plan de site bilingue — CDC §14 : sitemap XML, URLs canoniques et
 * correspondances `hreflang` par entrée (slugs traduits compris).
 */
export default function sitemap(): MetadataRoute.Sitemap {
  const absolute = (locale: Locale, path: string) =>
    `${SITE_URL}${path === '/' ? `/${locale}` : `/${locale}${path}`}`;

  const languages = (paths: { fr: string; en: string }) => ({
    languages: {
      fr: absolute('fr', paths.fr),
      en: absolute('en', paths.en),
    },
  });

  const routes = [
    pagePaths.home,
    pagePaths.expertises,
    pagePaths.solutions,
    pagePaths.realisations,
    pagePaths.renfort,
    pagePaths.approche,
    pagePaths.apropos,
    pagePaths.insights,
    pagePaths.contact,
    pagePaths.mentionsLegales,
    pagePaths.confidentialite,
  ];

  const items: MetadataRoute.Sitemap = [];

  for (const route of routes) {
    const home = route.fr === '/';
    for (const locale of LOCALES) {
      items.push({
        url: absolute(locale, route[locale]),
        lastModified: new Date(),
        changeFrequency: home ? 'monthly' : 'yearly',
        priority: home ? 1 : 0.7,
        alternates: languages(route),
      });
    }
  }

  for (const collection of COLLECTIONS) {
    if (collection === 'legal' || collection === 'secteurs') continue;
    const segment = sectionSegments[collection];
    for (const entry of getCollection(collection, 'fr')) {
      const translation = getTranslation(entry, 'en');
      if (!translation) continue;
      const paths = {
        fr: `/${segment.fr}/${entry.data.slug}`,
        en: `/${segment.en}/${translation.data.slug}`,
      };
      const lastModified = entry.data.updatedAt ? new Date(entry.data.updatedAt) : new Date();
      for (const locale of LOCALES) {
        items.push({
          url: absolute(locale, paths[locale]),
          lastModified,
          changeFrequency: 'yearly',
          priority: 0.6,
          alternates: languages(paths),
        });
      }
    }
  }

  return items;
}
