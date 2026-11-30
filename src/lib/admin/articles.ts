import fs from 'node:fs';
import path from 'node:path';
import matter from 'gray-matter';
import { BLOG_CATEGORIES } from '@/content/categories';
import { schemas, type Locale } from '@/content/schema';

/**
 * Accès disque à la collection `articles` pour l'espace de gestion.
 *
 * Contrairement au chargeur public (`src/content`), ces fonctions lisent aussi
 * les brouillons et n'échouent pas sur un contenu partiellement rempli : elles
 * servent à l'édition. Tout enregistrement repasse par le schéma Zod officiel,
 * donc un article validé ici reste valide au build.
 */

const ARTICLES_ROOT = path.join(process.cwd(), 'content', 'articles');
const PUBLIC_ROOT = path.join(process.cwd(), 'public');
const LOCALES: Locale[] = ['fr', 'en'];

export type AdminArticleEntry = {
  locale: Locale;
  slug: string;
  file: string;
  data: Record<string, unknown>;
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
  seoTitle: string;
  seoDescription: string;
  body: string;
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
  imageAlt: string;
  fr: LocaleFields;
  en: LocaleFields;
};

export type SaveResult =
  | { ok: true; key: string }
  | { ok: false; errors: string[] };

function readEntries(locale: Locale): AdminArticleEntry[] {
  const dir = path.join(ARTICLES_ROOT, locale);
  if (!fs.existsSync(dir)) return [];

  return fs
    .readdirSync(dir)
    .filter((name) => name.endsWith('.mdx') || name.endsWith('.md'))
    .sort()
    .map((file) => {
      const absolute = path.join(dir, file);
      const raw = fs.readFileSync(absolute, 'utf8');
      const { data, content } = matter(raw);
      return {
        locale,
        slug: file.replace(/\.mdx?$/, ''),
        file: absolute,
        data,
        body: content.trim(),
      };
    });
}

export function listArticlePairs(): ArticlePair[] {
  const pairs = new Map<string, ArticlePair>();

  for (const locale of LOCALES) {
    for (const entry of readEntries(locale)) {
      const key =
        typeof entry.data.translationKey === 'string' ? entry.data.translationKey : entry.slug;
      const pair = pairs.get(key) ?? { key };
      pair[locale] = entry;
      pairs.set(key, pair);
    }
  }

  return [...pairs.values()].sort((a, b) => {
    const dateA = String(a.fr?.data.date ?? a.en?.data.date ?? '');
    const dateB = String(b.fr?.data.date ?? b.en?.data.date ?? '');
    return dateB.localeCompare(dateA) || a.key.localeCompare(b.key);
  });
}

export function findArticlePair(key: string): ArticlePair | undefined {
  return listArticlePairs().find((pair) => pair.key === key);
}

export function categoryLabel(key: string, locale: Locale): string {
  const category = BLOG_CATEGORIES.find((item) => item.key === key);
  return category ? category[locale] : key;
}

export function todayIso(): string {
  return new Date().toISOString().slice(0, 10);
}

function hasFile(locale: Locale, slug: string): boolean {
  return (
    fs.existsSync(path.join(ARTICLES_ROOT, locale, `${slug}.mdx`)) ||
    fs.existsSync(path.join(ARTICLES_ROOT, locale, `${slug}.md`))
  );
}

function titleFromFile(entry: AdminArticleEntry | undefined): string {
  return typeof entry?.data.title === 'string' ? entry.data.title : '';
}

function clean(value: unknown): string {
  return typeof value === 'string' ? value.trim() : '';
}

function asString(value: unknown): string {
  return typeof value === 'string' ? value : '';
}

function buildFrontmatter(
  input: ArticleInput,
  locale: Locale,
  slug: string,
  fields: LocaleFields,
  seo: { title: string; description: string },
) {
  return {
    title: fields.title,
    slug,
    translationKey: input.key,
    locale,
    date: input.date,
    category: categoryLabel(input.categoryKey, locale),
    categoryKey: input.categoryKey,
    author: input.author,
    readingTime: input.readingTime,
    image: input.image,
    imageAlt: input.imageAlt,
    summary: fields.summary,
    seo,
    demo: input.demo,
    draft: input.draft,
    updatedAt: todayIso(),
  };
}

export function saveArticle(input: ArticleInput): SaveResult {
  const errors: string[] = [];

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
  if (input.author.length < 2) errors.push('Auteur requis.');

  const existing = input.mode === 'update' ? findArticlePair(input.key) : undefined;
  if (input.mode === 'create') {
    if (listArticlePairs().some((pair) => pair.key === input.key)) {
      errors.push(`Un article avec l'identifiant « ${input.key} » existe déjà.`);
    }
  }
  if (input.mode === 'create' && hasFile('fr', slugFor(input, 'fr'))) {
    errors.push(`Un fichier FR existe déjà pour ce slug : ${slugFor(input, 'fr')}.mdx`);
  }
  if (input.mode === 'create' && hasFile('en', slugFor(input, 'en'))) {
    errors.push(`Un fichier EN existe déjà pour ce slug : ${slugFor(input, 'en')}.mdx`);
  }
  if (input.mode === 'update' && !existing) {
    errors.push('Article introuvable : il a peut-être été supprimé ou renommé.');
  }

  const localePayloads = LOCALES.map((locale) => {
    const fields = input[locale];
    const slug = existing?.[locale]?.slug ?? slugFor(input, locale);

    const title = fields.title.trim();
    const summary = fields.summary.trim();
    const body = fields.body.trim();
    const seoTitle = (fields.seoTitle.trim() || `${title} | Af-consulting`).slice(0, 70);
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

    const frontmatter = buildFrontmatter(input, locale, slug, { ...fields, title, summary, body }, {
      title: seoTitle,
      description: seoDescription,
    });

    const parsed = schemas.articles.safeParse(frontmatter);
    if (!parsed.success) {
      for (const issue of parsed.error.issues) {
        errors.push(`${locale.toUpperCase()} · ${issue.path.join('.') || 'champ'} : ${issue.message}`);
      }
    }

    return { locale, slug, fields, seoTitle, seoDescription, body, frontmatter };
  });

  if (errors.length > 0) return { ok: false, errors };

  for (const payload of localePayloads) {
    const dir = path.join(ARTICLES_ROOT, payload.locale);
    fs.mkdirSync(dir, { recursive: true });

    const target = path.join(dir, `${payload.slug}.mdx`);
    const raw = matter.stringify(`${payload.body}\n`, payload.frontmatter);
    const tmp = `${target}.tmp`;
    fs.writeFileSync(tmp, raw, 'utf8');
    fs.renameSync(tmp, target);
  }

  return { ok: true, key: input.key };
}

function slugFor(input: ArticleInput, locale: Locale): string {
  const provided = locale === 'fr' ? input.frSlug.trim() : input.enSlug.trim();
  if (provided) return provided;

  const value = input[locale].title
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 70);
  return value || input.key;
}

export function deleteArticle(key: string): boolean {
  const pair = findArticlePair(key);
  if (!pair) return false;

  for (const locale of LOCALES) {
    const entry = pair[locale];
    if (entry && fs.existsSync(entry.file)) {
      fs.rmSync(entry.file, { force: true });
    }
  }
  return true;
}

export function articleFields(entry: AdminArticleEntry | undefined): LocaleFields {
  return {
    title: titleFromFile(entry),
    summary: asString(entry?.data.summary),
    seoTitle: asString((entry?.data.seo as { title?: unknown } | undefined)?.title),
    seoDescription: asString(
      (entry?.data.seo as { description?: unknown } | undefined)?.description,
    ),
    body: entry?.body ?? '',
  };
}

export function entryMeta(entry: AdminArticleEntry | undefined) {
  return {
    slug: entry?.slug ?? '',
    date: asString(entry?.data.date),
    author: asString(entry?.data.author) || 'Équipe Af-consulting',
    readingTime: Number(entry?.data.readingTime ?? 5),
    image: asString(entry?.data.image),
    imageAlt: asString(entry?.data.imageAlt),
    categoryKey: asString(entry?.data.categoryKey),
    draft: entry?.data.draft === true,
    demo: entry?.data.demo !== false,
  };
}

export { clean };
