import { COLLECTIONS, type CollectionName } from '@/content/schema';
import { getCollection, getTranslation } from '@/content';
import { publishedArticlePathPairs } from './articles';
import type { AlternateMap } from './alternates';

export type { AlternateMap } from './alternates';
export { localizedPath, localeFromPath, switchLocalePath } from './alternates';

/**
 * Construction de la carte FR ⇄ EN des routes (côté serveur uniquement : elle
 * lit les contenus sur le disque). Utilisée par l'en-tête pour le sélecteur de
 * langue et par les métadonnées pour `hreflang` (CDC §3, §14).
 */

type SectionPrefixes = Record<Exclude<CollectionName, 'legal'>, { fr: string; en: string }>;

const staticPairs: [string, string][] = [
  ['/expertises', '/expertises'],
  ['/solutions', '/solutions'],
  ['/renfort-ingenierie', '/engineering-staffing'],
  ['/approche', '/approach'],
  ['/a-propos', '/about'],
  ['/insights', '/insights'],
  ['/blog', '/blog'],
  ['/contact', '/contact'],
  ['/mentions-legales', '/legal-notice'],
  ['/confidentialite', '/privacy'],
];

const sectionPrefix: SectionPrefixes = {
  expertises: { fr: 'expertises', en: 'expertises' },
  secteurs: { fr: 'secteurs', en: 'industries' },
  solutions: { fr: 'solutions', en: 'solutions' },
};

export async function buildAlternateMap(): Promise<AlternateMap> {
  const map: AlternateMap = { '/fr': '/en', '/en': '/fr' };

  for (const [fr, en] of staticPairs) {
    map[`/fr${fr}`] = `/en${en}`;
    map[`/en${en}`] = `/fr${fr}`;
    // Les URLs anglaises sont réécrites par le middleware vers le segment
    // français interne (`/en/industries` → `/en/secteurs`) ; `usePathname()`
    // côté client renvoie le chemin interne, il faut donc aussi le mapper.
    if (fr !== en) {
      map[`/en${fr}`] = `/fr${fr}`;
    }
  }

  for (const collection of COLLECTIONS) {
    if (collection === 'legal' || collection === 'secteurs') continue;
    const prefix = sectionPrefix[collection];
    for (const entry of getCollection(collection, 'fr')) {
      const translation = getTranslation(entry, 'en');
      if (!translation) continue;
      map[`/fr/${prefix.fr}/${entry.data.slug}`] = `/en/${prefix.en}/${translation.data.slug}`;
      map[`/en/${prefix.en}/${translation.data.slug}`] = `/fr/${prefix.fr}/${entry.data.slug}`;
      // Même raison : chemin interne anglais (`/en/secteurs/...`) → page FR.
      if (prefix.fr !== prefix.en) {
        map[`/en/${prefix.fr}/${translation.data.slug}`] = `/fr/${prefix.fr}/${entry.data.slug}`;
      }
    }
  }

  for (const pair of await publishedArticlePathPairs()) {
    map[`/fr/insights/${pair.fr.slug}`] = `/en/insights/${pair.en.slug}`;
    map[`/en/insights/${pair.en.slug}`] = `/fr/insights/${pair.fr.slug}`;
  }

  return map;
}
