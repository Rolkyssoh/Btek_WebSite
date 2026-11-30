import type { Locale } from '@/content/schema';

export type BlogCategoryKey =
  | 'transformation-digitale'
  | 'cybersecurite'
  | 'ia-data';

type BlogCategory = {
  key: BlogCategoryKey;
  fr: string;
  en: string;
  frDescription: string;
  enDescription: string;
};

/**
 * Thématiques du blog. Le `key` sert d'identifiant stable dans les URLs
 * (`/blog/categorie/{key}`) et dans le frontmatter des articles (`categoryKey`).
 */
export const BLOG_CATEGORIES: readonly BlogCategory[] = [
  {
    key: 'transformation-digitale',
    fr: 'Transformation digitale',
    en: 'Digital transformation',
    frDescription:
      'Décider, prioriser et piloter les transformations qui tiennent dans le temps.',
    enDescription:
      'Decide, prioritise and steer transformations that hold over time.',
  },
  {
    key: 'cybersecurite',
    fr: 'Cybersécurité',
    en: 'Cybersecurity',
    frDescription:
      'Réduire l’exposition, protéger les données et rendre les systèmes résilients.',
    enDescription:
      'Reduce exposure, protect data and make systems resilient.',
  },
  {
    key: 'ia-data',
    fr: 'IA & Data',
    en: 'AI & Data',
    frDescription:
      'Construire des socles de données fiables et des cas d’usage d’IA utiles.',
    enDescription:
      'Build reliable data foundations and useful AI use cases.',
  },
];

export function blogCategory(key: string): BlogCategory | undefined {
  return BLOG_CATEGORIES.find((category) => category.key === key);
}

export function blogCategoryLabel(key: string, locale: Locale): string {
  const category = blogCategory(key);
  return category ? category[locale] : key;
}

export function blogCategoryDescription(key: string, locale: Locale): string {
  const category = blogCategory(key);
  if (!category) return '';
  return locale === 'fr' ? category.frDescription : category.enDescription;
}
