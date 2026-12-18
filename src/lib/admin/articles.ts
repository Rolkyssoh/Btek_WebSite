import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';
import { z } from 'zod';
import { BLOG_CATEGORIES } from '@/content/categories';
import type { Locale } from '@/content/schema';
import { prisma } from '@/lib/prisma';
import { rebrandLegacyText } from '@/lib/brand';
import { isGallerySrc, parseGallery, type ArticleGalleryImage } from '@/lib/articles';

/**
 * Accès base de données aux articles pour l'espace de gestion.
 *
 * Les fonctions publiques (`src/lib/articles.ts`) ne renvoient que les articles
 * publiés ; ici on lit aussi les brouillons et on écrit. Toute écriture est
 * validée (Zod + règles maison) avant d'être envoyée dans une transaction.
 */

const LOCALES: Locale[] = ['fr', 'en'];
const PUBLIC_ROOT = path.join(process.cwd(), 'public');

export type AdminArticleEntry = {
  locale: Locale;
  slug: string;
  data: {
    title: string;
    summary: string;
    seo: { title: string; description: string };
    date: string;
    categoryKey: string;
    author: string;
    readingTime: number;
    image: string;
    imageAlt: string;
    gallery: ArticleGalleryImage[];
    draft: boolean;
    demo: boolean;
    translationKey: string;
  };
  body: string;
};

export type ArticlePair = {
  key: string;
  fr?: AdminArticleEntry;
  en?: AdminArticleEntry;
};

export type LocaleFields = {
  title: string;
  summary: string;
  imageAlt: string;
  seoTitle: string;
  seoDescription: string;
  body: string;
};

/** Ligne de galerie saisie dans l'admin : une image, deux textes alternatifs. */
export type GalleryRowInput = {
  src: string;
  altFr: string;
  altEn: string;
};

export type ArticleInput = {
  key: string;
  mode: 'create' | 'update';
  frSlug: string;
  enSlug: string;
  draft: boolean;
  demo: boolean;
  date: string;
  categoryKey: string;
  author: string;
  readingTime: number;
  image: string;
  gallery: GalleryRowInput[];
  fr: LocaleFields;
  en: LocaleFields;
};

export type SaveResult = { ok: true; key: string } | { ok: false; errors: string[] };

const isoDate = z.string().regex(/^\d{4}-\d{2}-\d{2}$/, 'date attendue au format AAAA-MM-JJ');
const categoryEnum = z.enum(
  BLOG_CATEGORIES.map((category) => category.key) as [string, ...string[]],
);

const articleSchema = z.object({
  title: z.string().min(3, 'titre trop court'),
  slug: z
    .string()
    .min(2)
    .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, 'slug en minuscules séparées par des tirets'),
  translationKey: z.string().min(2),
  locale: z.enum(['fr', 'en']),
  date: isoDate,
  category: z.string().min(2),
  categoryKey: categoryEnum,
  author: z.string().min(2),
  readingTime: z.number().int().min(1).max(60),
  image: z.string().startsWith('/images/'),
  imageAlt: z.string().min(5),
  gallery: z.array(
    z.object({
      src: z.string().refine(isGallerySrc, 'chemin d’image invalide'),
      alt: z.string().min(5),
      width: z.number().int().positive().optional(),
      height: z.number().int().positive().optional(),
    }),
  ),
  summary: z.string().min(20).max(220),
  seo: z.object({ title: z.string().min(10).max(70), description: z.string().min(50).max(170) }),
  demo: z.boolean(),
  draft: z.boolean(),
});

function toEntry(row: {
  locale: string;
  slug: string;
  title: string;
  summary: string;
  body: string;
  seoTitle: string;
  seoDescription: string;
  date: Date;
  categoryKey: string;
  author: string;
  readingTime: number;
  image: string;
  imageAlt: string;
  gallery?: unknown;
  draft: boolean;
  demo: boolean;
  translationKey: string;
}): AdminArticleEntry {
  return {
    locale: row.locale as Locale,
    slug: row.slug,
    data: {
      title: rebrandLegacyText(row.title),
      summary: rebrandLegacyText(row.summary),
      seo: {
        title: rebrandLegacyText(row.seoTitle),
        description: rebrandLegacyText(row.seoDescription),
      },
      date: row.date.toISOString().slice(0, 10),
      categoryKey: row.categoryKey,
      author: rebrandLegacyText(row.author),
      readingTime: row.readingTime,
      image: row.image,
      imageAlt: row.imageAlt,
      gallery: parseGallery(row.gallery),
      draft: row.draft,
      demo: row.demo,
      translationKey: row.translationKey,
    },
    body: rebrandLegacyText(row.body),
  };
}

export async function listArticlePairs(): Promise<ArticlePair[]> {
  const rows = await prisma.article.findMany({ orderBy: { date: 'desc' } });
  const pairs = new Map<string, ArticlePair>();

  for (const row of rows) {
    const pair = pairs.get(row.translationKey) ?? { key: row.translationKey };
    pair[row.locale as Locale] = toEntry(row);
    pairs.set(row.translationKey, pair);
  }

  return [...pairs.values()].sort((a, b) => {
    const dateA = a.fr?.data.date ?? a.en?.data.date ?? '';
    const dateB = b.fr?.data.date ?? b.en?.data.date ?? '';
    return dateB.localeCompare(dateA) || a.key.localeCompare(b.key);
  });
}

export async function findArticlePair(key: string): Promise<ArticlePair | undefined> {
  const rows = await prisma.article.findMany({ where: { translationKey: key } });
  if (rows.length === 0) return undefined;

  const pair: ArticlePair = { key };
  for (const row of rows) {
    pair[row.locale as Locale] = toEntry(row);
  }
  return pair;
}

export function categoryLabel(key: string, locale: Locale): string {
  const category = BLOG_CATEGORIES.find((item) => item.key === key);
  return category ? category[locale] : key;
}

export function todayIso(): string {
  return new Date().toISOString().slice(0, 10);
}

function buildValues(
  input: ArticleInput,
  locale: Locale,
  slug: string,
  fields: LocaleFields,
  seo: { title: string; description: string },
  gallery: ArticleGalleryImage[],
) {
  return {
    translationKey: input.key,
    locale,
    slug,
    title: fields.title.trim(),
    summary: fields.summary.trim(),
    body: fields.body.trim(),
    categoryKey: input.categoryKey,
    date: new Date(`${input.date}T00:00:00.000Z`),
    author: input.author.trim(),
    readingTime: input.readingTime,
    image: input.image.trim(),
    imageAlt: fields.imageAlt.trim(),
    gallery,
    seoTitle: seo.title,
    seoDescription: seo.description,
    demo: input.demo,
    draft: input.draft,
  };
}

/**
 * Valide les lignes de galerie et prépare le JSON stocké par langue.
 * Les dimensions sont relues dans le fichier (sharp) pour que la mosaïque
 * conserve le ratio naturel de chaque image côté public.
 */
async function collectGallery(
  rows: GalleryRowInput[],
  errors: string[],
): Promise<{ fr: ArticleGalleryImage[]; en: ArticleGalleryImage[] }> {
  const fr: ArticleGalleryImage[] = [];
  const en: ArticleGalleryImage[] = [];
  const dimensions = new Map<string, { width: number; height: number } | null>();

  for (const row of rows) {
    const src = row.src.trim();
    const altFr = row.altFr.trim();
    const altEn = row.altEn.trim();
    if (!src && !altFr && !altEn) continue;

    if (!isGallerySrc(src)) {
      errors.push('Galerie : chemin /images/… ou média téléversé /api/media/… attendu.');
      continue;
    }
    if (altFr.length < 5) {
      errors.push(`Galerie FR · ${src} : texte alternatif requis (5 caractères minimum).`);
    }
    if (altEn.length < 5) {
      errors.push(`Galerie EN · ${src} : texte alternatif requis (5 caractères minimum).`);
    }

    let dims: { width: number; height: number } | null = null;
    if (src.startsWith('/api/media/')) {
      const asset = await prisma.mediaAsset.findUnique({
        where: { id: src.slice('/api/media/'.length) },
        select: { width: true, height: true },
      });
      if (!asset) {
        errors.push(`Galerie : média téléversé introuvable : ${src}`);
        continue;
      }
      dims = { width: asset.width, height: asset.height };
    } else {
      const filePath = path.join(PUBLIC_ROOT, src.replace(/^\//, ''));
      if (!fs.existsSync(filePath)) {
        errors.push(`Galerie : image introuvable dans public : ${src}`);
        continue;
      }
      let cached = dimensions.get(src);
      if (cached === undefined) {
        try {
          const meta = await sharp(filePath).metadata();
          cached = meta.width && meta.height ? { width: meta.width, height: meta.height } : null;
        } catch {
          cached = null;
        }
        dimensions.set(src, cached);
      }
      dims = cached;
    }
    if (!dims) {
      errors.push(`Galerie : dimensions illisibles pour ${src}.`);
      continue;
    }

    fr.push({ src, alt: altFr, width: dims.width, height: dims.height });
    en.push({ src, alt: altEn, width: dims.width, height: dims.height });
  }

  return { fr, en };
}

export async function saveArticle(input: ArticleInput): Promise<SaveResult> {
  const errors: string[] = [];
  const existing = input.mode === 'update' ? await findArticlePair(input.key) : undefined;

  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(input.key)) {
    errors.push('Identifiant : minuscules, chiffres et tirets uniquement.');
  }
  if (!/^\d{4}-\d{2}-\d{2}$/.test(input.date)) {
    errors.push('Date : format AAAA-MM-JJ attendu.');
  }
  if (!Number.isInteger(input.readingTime) || input.readingTime < 1 || input.readingTime > 60) {
    errors.push('Temps de lecture : nombre entier entre 1 et 60.');
  }
  if (!input.image.startsWith('/images/')) {
    errors.push('Image : chemin commençant par /images/.');
  } else if (!fs.existsSync(path.join(PUBLIC_ROOT, input.image.replace(/^\//, '')))) {
    errors.push(`Image introuvable dans public : ${input.image}`);
  }
  if (!BLOG_CATEGORIES.some((category) => category.key === input.categoryKey)) {
    errors.push('Thématique inconnue.');
  }
  if (input.author.trim().length < 2) errors.push('Auteur requis.');

  if (input.mode === 'create') {
    const duplicateKey = await prisma.article.count({ where: { translationKey: input.key } });
    if (duplicateKey > 0) {
      errors.push(`Un article avec l'identifiant « ${input.key} » existe déjà.`);
    }
  } else if (!existing) {
    errors.push('Article introuvable : il a peut-être été supprimé.');
  }

  const galleries = await collectGallery(input.gallery ?? [], errors);

  const payloads = LOCALES.map((locale) => {
    const fields = input[locale];
    const slug = existing?.[locale]?.slug ?? (locale === 'fr' ? input.frSlug : input.enSlug).trim();

    const title = fields.title.trim();
    const summary = fields.summary.trim();
    const body = fields.body.trim();
    const seoTitle = (fields.seoTitle.trim() || `${title} | BANTU-TEK`).slice(0, 70);
    const seoDescription = (fields.seoDescription.trim() || summary).slice(0, 170);

    if (title.length < 3) errors.push(`${locale.toUpperCase()} · Titre : au moins 3 caractères.`);
    if (summary.length < 20 || summary.length > 220) {
      errors.push(`${locale.toUpperCase()} · Résumé : entre 20 et 220 caractères.`);
    }
    if (body.length < 80) errors.push(`${locale.toUpperCase()} · Corps : au moins 80 caractères.`);
    if (seoTitle.length < 10) errors.push(`${locale.toUpperCase()} · Titre SEO : au moins 10 caractères.`);
    if (seoDescription.length < 50) {
      errors.push(`${locale.toUpperCase()} · Description SEO : au moins 50 caractères.`);
    }

    const values = buildValues(
      input,
      locale,
      slug,
      { ...fields, title, summary, body },
      { title: seoTitle, description: seoDescription },
      galleries[locale],
    );
    const parsed = articleSchema.safeParse({
      ...values,
      // `values.date` est converti en Date pour Prisma : on valide la chaîne.
      date: input.date,
      locale,
      category: categoryLabel(input.categoryKey, locale),
      seo: { title: seoTitle, description: seoDescription },
    });
    if (!parsed.success) {
      for (const issue of parsed.error.issues) {
        errors.push(`${locale.toUpperCase()} · ${issue.path.join('.') || 'champ'} : ${issue.message}`);
      }
    }

    return { locale, values, slug };
  });

  if (input.mode === 'create') {
    for (const payload of payloads) {
      const duplicateSlug = await prisma.article.count({
        where: { locale: payload.locale, slug: payload.slug },
      });
      if (duplicateSlug > 0) {
        errors.push(
          `${payload.locale.toUpperCase()} · Le slug « ${payload.slug} » est déjà utilisé par un autre article.`,
        );
      }
    }
  }

  if (errors.length > 0) return { ok: false, errors };

  await prisma.$transaction(async (tx) => {
    for (const payload of payloads) {
      await tx.article.upsert({
        where: {
          translationKey_locale: { translationKey: input.key, locale: payload.locale },
        },
        create: payload.values,
        update: payload.values,
      });
    }
  });

  return { ok: true, key: input.key };
}

export async function deleteArticle(key: string): Promise<boolean> {
  const result = await prisma.article.deleteMany({ where: { translationKey: key } });
  return result.count > 0;
}

export function articleFields(entry: AdminArticleEntry | undefined): LocaleFields {
  return {
    title: entry?.data.title ?? '',
    summary: entry?.data.summary ?? '',
    imageAlt: entry?.data.imageAlt ?? '',
    seoTitle: entry?.data.seo?.title ?? '',
    seoDescription: entry?.data.seo?.description ?? '',
    body: entry?.body ?? '',
  };
}

/** Fusionne les galeries FR/EN en lignes d'édition (mêmes images, alt par langue). */
export function galleryRowsFromPair(
  fr: AdminArticleEntry | undefined,
  en: AdminArticleEntry | undefined,
): GalleryRowInput[] {
  const frGallery = fr?.data.gallery ?? [];
  const enGallery = en?.data.gallery ?? [];
  const matched = new Set<number>();
  const rows: GalleryRowInput[] = [];

  for (const item of frGallery) {
    const index = enGallery.findIndex(
      (candidate, candidateIndex) => !matched.has(candidateIndex) && candidate.src === item.src,
    );
    if (index >= 0) matched.add(index);
    const enMatch = index >= 0 ? enGallery[index] : undefined;
    rows.push({
      src: item.src,
      altFr: item.alt,
      altEn: enMatch?.alt ?? '',
    });
  }
  enGallery.forEach((item, index) => {
    if (!matched.has(index)) {
      rows.push({ src: item.src, altFr: '', altEn: item.alt });
    }
  });

  return rows;
}

export function entryMeta(entry: AdminArticleEntry | undefined) {
  return {
    slug: entry?.slug ?? '',
    date: entry?.data.date ?? '',
    author: entry?.data.author || 'Équipe BANTU-TEK',
    readingTime: entry?.data.readingTime ?? 5,
    image: entry?.data.image ?? '',
    categoryKey: entry?.data.categoryKey ?? '',
    draft: entry?.data.draft === true,
    demo: entry?.data.demo !== false,
  };
}
