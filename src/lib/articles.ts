import type { Article as PrismaArticle } from '@prisma/client';
import { BLOG_CATEGORIES, blogCategoryLabel } from '@/content/categories';
import { rebrandLegacyText } from './brand';
import type { Locale } from '@/content/schema';
import { prisma } from './prisma';

/**
 * Couche de lecture publique des articles (PostgreSQL via Prisma).
 *
 * Les brouillons (`draft = true`) ne sont jamais renvoyés par ces fonctions :
 * ils n'apparaissent ni sur le blog, ni dans les insights, ni dans le sitemap.
 * L'admin utilise des fonctions dédiées dans `src/lib/admin/articles.ts`.
 */

export type ArticleGalleryImage = {
  src: string;
  alt: string;
  width?: number;
  height?: number;
};

export type ArticleData = {
  title: string;
  slug: string;
  translationKey: string;
  locale: Locale;
  date: string;
  category: string;
  categoryKey: string;
  author: string;
  readingTime: number;
  image: string;
  imageAlt: string;
  gallery: ArticleGalleryImage[];
  summary: string;
  seo: { title: string; description: string };
  demo: boolean;
  draft: boolean;
  updatedAt?: string;
};

/** Forme consommée par les composants éditoriaux (proche de l'ancien MDX). */
export type ArticleView = {
  collection: 'articles';
  locale: Locale;
  source: string;
  body: string;
  data: ArticleData;
};

/** Sources autorisées pour une image de galerie : fichier public ou média téléversé. */
export function isGallerySrc(src: string): boolean {
  return src.startsWith('/images/') || /^\/api\/media\/[A-Za-z0-9_-]+$/.test(src);
}

/** Normalise la galerie JSON stockée en base (tolère les entrées incomplètes). */
export function parseGallery(value: unknown): ArticleGalleryImage[] {
  if (!Array.isArray(value)) return [];
  const gallery: ArticleGalleryImage[] = [];
  for (const item of value) {
    if (!item || typeof item !== 'object') continue;
    const candidate = item as Record<string, unknown>;
    const src = typeof candidate.src === 'string' ? candidate.src : '';
    if (!isGallerySrc(src)) continue;
    const alt = typeof candidate.alt === 'string' ? candidate.alt : '';
    const width =
      typeof candidate.width === 'number' && candidate.width > 0 ? candidate.width : undefined;
    const height =
      typeof candidate.height === 'number' && candidate.height > 0 ? candidate.height : undefined;
    gallery.push({ src, alt, width, height });
  }
  return gallery;
}

export function toArticleView(row: PrismaArticle): ArticleView {
  const locale = row.locale as Locale;
  return {
    collection: 'articles',
    locale,
    source: `db:article:${row.id}`,
    body: rebrandLegacyText(row.body),
    data: {
      title: rebrandLegacyText(row.title),
      slug: row.slug,
      translationKey: row.translationKey,
      locale,
      date: row.date.toISOString().slice(0, 10),
      category: blogCategoryLabel(row.categoryKey, locale),
      categoryKey: row.categoryKey,
      author: rebrandLegacyText(row.author),
      readingTime: row.readingTime,
      image: row.image,
      imageAlt: row.imageAlt,
      gallery: parseGallery(row.gallery),
      summary: rebrandLegacyText(row.summary),
      seo: {
        title: rebrandLegacyText(row.seoTitle),
        description: rebrandLegacyText(row.seoDescription),
      },
      demo: row.demo,
      draft: row.draft,
      updatedAt: row.updatedAt.toISOString().slice(0, 10),
    },
  };
}

export async function listPublishedArticles(locale: Locale): Promise<ArticleView[]> {
  const rows = await prisma.article.findMany({
    where: { locale, draft: false },
    orderBy: { date: 'desc' },
  });
  return rows.map(toArticleView);
}

export async function listPublishedArticlesByCategory(
  locale: Locale,
  categoryKey: string,
): Promise<ArticleView[]> {
  const rows = await prisma.article.findMany({
    where: { locale, draft: false, categoryKey },
    orderBy: { date: 'desc' },
  });
  return rows.map(toArticleView);
}

export async function getPublishedArticle(
  locale: Locale,
  slug: string,
): Promise<ArticleView | undefined> {
  const row = await prisma.article.findFirst({
    where: { locale, slug, draft: false },
  });
  return row ? toArticleView(row) : undefined;
}

export async function getPublishedArticleByKey(
  locale: Locale,
  translationKey: string,
): Promise<ArticleView | undefined> {
  const row = await prisma.article.findFirst({
    where: { locale, translationKey, draft: false },
  });
  return row ? toArticleView(row) : undefined;
}

export async function listRelatedArticles(
  locale: Locale,
  excludeSlug: string,
  take = 3,
): Promise<ArticleView[]> {
  const rows = await prisma.article.findMany({
    where: { locale, draft: false, slug: { not: excludeSlug } },
    orderBy: { date: 'desc' },
    take,
  });
  return rows.map(toArticleView);
}

/** Paramètres statiques des fiches publiées (`/insights/[slug]`). */
export async function publishedArticleParams(): Promise<{ locale: Locale; slug: string }[]> {
  const rows = await prisma.article.findMany({
    where: { draft: false },
    select: { locale: true, slug: true },
  });
  return rows.map((row) => ({ locale: row.locale as Locale, slug: row.slug }));
}

/** Dernière date de publication par thématique (sitemap). */
export async function categoryLastModified(): Promise<Record<string, string>> {
  const rows = await prisma.article.findMany({
    where: { locale: 'fr', draft: false },
    select: { categoryKey: true, date: true },
  });

  const latest: Record<string, string> = {};
  for (const row of rows) {
    const date = row.date.toISOString().slice(0, 10);
    const previous = latest[row.categoryKey];
    if (!previous || date > previous) {
      latest[row.categoryKey] = date;
    }
  }
  return latest;
}

export function blogCategoryKeys(): string[] {
  return BLOG_CATEGORIES.map((category) => category.key);
}

/**
 * Paires FR/EN publiées, avec leur date, pour le sitemap et les `hreflang`.
 * Une paire n'est renvoyée que si les deux langues sont publiées.
 */
export async function publishedArticlePathPairs(): Promise<
  { fr: { slug: string; date: string }; en: { slug: string; date: string } }[]
> {
  const rows = await prisma.article.findMany({
    where: { draft: false },
    select: { locale: true, slug: true, translationKey: true, date: true },
  });

  const byKey = new Map<string, { fr?: typeof rows[number]; en?: typeof rows[number] }>();
  for (const row of rows) {
    const pair = byKey.get(row.translationKey) ?? {};
    pair[row.locale as Locale] = row;
    byKey.set(row.translationKey, pair);
  }

  const pairs: { fr: { slug: string; date: string }; en: { slug: string; date: string } }[] = [];
  for (const pair of byKey.values()) {
    if (!pair.fr || !pair.en) continue;
    pairs.push({
      fr: { slug: pair.fr.slug, date: pair.fr.date.toISOString().slice(0, 10) },
      en: { slug: pair.en.slug, date: pair.en.date.toISOString().slice(0, 10) },
    });
  }

  return pairs;
}
