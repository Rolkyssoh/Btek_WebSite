import fs from 'node:fs';
import path from 'node:path';
import matter from 'gray-matter';
import { cache } from 'react';
import {
  COLLECTIONS,
  LOCALES,
  schemas,
  type CollectionName,
  type ContentEntry,
  type Locale,
} from './schema';

/** Racine des contenus versionnés : `content/{collection}/{locale}/{slug}.mdx`. */
const CONTENT_ROOT = path.join(process.cwd(), 'content');

function readCollection<C extends CollectionName>(
  collection: C,
  locale: Locale,
): ContentEntry<C>[] {
  const dir = path.join(CONTENT_ROOT, collection, locale);
  if (!fs.existsSync(dir)) return [];

  const files = fs
    .readdirSync(dir)
    .filter((name) => name.endsWith('.mdx') || name.endsWith('.md'))
    .sort();

  const schema = schemas[collection];

  const entries = files.map((file) => {
    const absolute = path.join(dir, file);
    const source = path.relative(process.cwd(), absolute).replace(/\\/g, '/');
    const raw = fs.readFileSync(absolute, 'utf8');
    const { data, content } = matter(raw);

    const parsed = schema.safeParse({ ...data, locale });
    if (!parsed.success) {
      const issues = parsed.error.issues
        .map((issue) => `  • ${issue.path.join('.') || '(racine)'} : ${issue.message}`)
        .join('\n');
      throw new Error(
        `[contenu] Frontmatter invalide — ${source}\n${issues}\n` +
          `  Corriger le fichier, puis relancer le build (CDC §11 : validation au build).`,
      );
    }

    const expectedSlug = file.replace(/\.mdx?$/, '');
    if (parsed.data.slug !== expectedSlug) {
      throw new Error(
        `[contenu] ${source} : le slug « ${parsed.data.slug} » ne correspond pas au nom de fichier « ${expectedSlug} ».`,
      );
    }

    return { collection, locale, body: content, source, data: parsed.data } as ContentEntry<C>;
  });

  const keys = new Map<string, string>();
  for (const entry of entries) {
    const previous = keys.get(entry.data.translationKey);
    if (previous) {
      throw new Error(
        `[contenu] translationKey « ${entry.data.translationKey} » dupliquée en ${locale} : ${previous} et ${entry.source}.`,
      );
    }
    keys.set(entry.data.translationKey, entry.source);
  }

  return entries;
}

function sortEntries<C extends CollectionName>(entries: ContentEntry<C>[]): ContentEntry<C>[] {
  return [...entries].sort((a, b) => {
    const orderA = 'order' in a.data ? (a.data.order as number) : 0;
    const orderB = 'order' in b.data ? (b.data.order as number) : 0;
    return orderA - orderB || a.data.slug.localeCompare(b.data.slug);
  });
}

/** Toutes les entrées d'une collection pour une langue (brouillons inclus). */
export const getAllEntries = cache(
  <C extends CollectionName>(collection: C, locale: Locale): ContentEntry<C>[] =>
    sortEntries(readCollection(collection, locale)),
);

/** Entrées publiées : brouillons exclus. */
export const getCollection = cache(
  <C extends CollectionName>(collection: C, locale: Locale): ContentEntry<C>[] =>
    getAllEntries(collection, locale).filter((entry) => !entry.data.draft),
);

export const getEntry = cache(
  <C extends CollectionName>(
    collection: C,
    locale: Locale,
    slug: string,
  ): ContentEntry<C> | undefined =>
    getCollection(collection, locale).find((entry) => entry.data.slug === slug),
);

/**
 * Contrepartie traduite d'une entrée, via `translationKey` (CDC §3 : « équivalents
 * anglais avec slugs traduits et correspondance explicite »).
 */
export const getTranslation = cache(
  <C extends CollectionName>(entry: ContentEntry<C>, locale: Locale): ContentEntry<C> | undefined =>
    getCollection(entry.collection, locale).find(
      (candidate) => candidate.data.translationKey === entry.data.translationKey,
    ),
);

/** Résolution d'une clé de traduction vers l'entrée d'une langue donnée. */
export const getByTranslationKey = cache(
  <C extends CollectionName>(
    collection: C,
    locale: Locale,
    translationKey: string,
  ): ContentEntry<C> | undefined =>
    getCollection(collection, locale).find(
      (entry) => entry.data.translationKey === translationKey,
    ),
);

/** Paramètres statiques des routes de détail, pour les deux langues. */
export function getDetailParams<C extends CollectionName>(
  collection: C,
): { locale: Locale; slug: string }[] {
  return LOCALES.flatMap((locale) =>
    getCollection(collection, locale).map((entry) => ({ locale, slug: entry.data.slug })),
  );
}

/**
 * Contrôle d'intégrité inter-collections, appelé une fois par build depuis
 * `app/[locale]/layout.tsx` : aucune référence orpheline (CDC §11).
 */
export function assertContentIntegrity(): string[] {
  const errors: string[] = [];
  const keys = (collection: CollectionName, locale: Locale) =>
    new Set(getCollection(collection, locale).map((entry) => entry.data.translationKey));

  for (const locale of LOCALES) {
    const secteurKeys = keys('secteurs', locale);
    const expertiseKeys = keys('expertises', locale);
    const realisationKeys = new Set(
      getAllEntries('realisations', locale)
        .filter((entry) => (entry.data as { authorized?: boolean }).authorized !== false)
        .map((entry) => entry.data.translationKey),
    );

    for (const entry of getCollection('expertises', locale)) {
      for (const key of entry.data.relatedSecteurs) {
        if (!secteurKeys.has(key)) {
          errors.push(`${entry.source} : relatedSecteurs « ${key} » introuvable en ${locale}.`);
        }
      }
      for (const key of entry.data.relatedRealisations) {
        if (!realisationKeys.has(key)) {
          errors.push(
            `${entry.source} : relatedRealisations « ${key} » introuvable ou non autorisée en ${locale}.`,
          );
        }
      }
    }

    for (const entry of getCollection('secteurs', locale)) {
      for (const key of entry.data.relatedExpertises) {
        if (!expertiseKeys.has(key)) {
          errors.push(`${entry.source} : relatedExpertises « ${key} » introuvable en ${locale}.`);
        }
      }
    }

    for (const entry of getCollection('realisations', locale)) {
      if (!secteurKeys.has(entry.data.sector)) {
        errors.push(`${entry.source} : sector « ${entry.data.sector} » introuvable en ${locale}.`);
      }
    }
  }

  // Parité FR/EN : chaque clé de traduction existe dans les deux langues (CDC §3).
  for (const collection of COLLECTIONS) {
    if (collection === 'legal') continue;
    const fr = keys(collection, 'fr');
    const en = keys(collection, 'en');
    for (const key of fr) {
      if (!en.has(key)) errors.push(`${collection} : « ${key} » existe en FR mais pas en EN.`);
    }
    for (const key of en) {
      if (!fr.has(key)) errors.push(`${collection} : « ${key} » existe en EN mais pas en FR.`);
    }
  }

  return errors;
}
