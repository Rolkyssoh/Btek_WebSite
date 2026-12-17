'use server';

import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';
import { requireAdmin } from '@/lib/admin/auth';
import {
  deleteArticle,
  findArticlePair,
  saveArticle,
  type ArticleInput,
  type GalleryRowInput,
} from '@/lib/admin/articles';

export type SubmittedValues = {
  key: string;
  mode: 'create' | 'update';
  draft: boolean;
  demo: boolean;
  date: string;
  categoryKey: string;
  author: string;
  readingTime: number;
  image: string;
  gallery: GalleryRowInput[];
  fr: {
    title: string;
    slug: string;
    summary: string;
    imageAlt: string;
    seoTitle: string;
    seoDescription: string;
    body: string;
  };
  en: {
    title: string;
    slug: string;
    summary: string;
    imageAlt: string;
    seoTitle: string;
    seoDescription: string;
    body: string;
  };
};

export type ActionState =
  | { errors: string[]; revision: number; values: SubmittedValues }
  | null;

function text(formData: FormData, name: string): string {
  const value = formData.get(name);
  return typeof value === 'string' ? value.trim() : '';
}

function checked(formData: FormData, name: string): boolean {
  const value = formData.get(name);
  return value === 'on' || value === '1';
}

function parseGallery(formData: FormData): GalleryRowInput[] {
  const srcs = formData.getAll('gallery_src').map((value) => (typeof value === 'string' ? value.trim() : ''));
  const altFrs = formData.getAll('gallery_altFr').map((value) => (typeof value === 'string' ? value.trim() : ''));
  const altEns = formData.getAll('gallery_altEn').map((value) => (typeof value === 'string' ? value.trim() : ''));

  const rows: GalleryRowInput[] = [];
  for (let index = 0; index < srcs.length; index += 1) {
    const src = srcs[index] ?? '';
    const altFr = altFrs[index] ?? '';
    const altEn = altEns[index] ?? '';
    if (!src && !altFr && !altEn) continue;
    rows.push({ src, altFr, altEn });
  }
  return rows;
}

function parseInput(formData: FormData): ArticleInput {
  const mode = text(formData, 'mode') === 'update' ? 'update' : 'create';
  const key = text(formData, 'key') || text(formData, 'fr_slug');

  return {
    key,
    mode,
    frSlug: text(formData, 'fr_slug'),
    enSlug: text(formData, 'en_slug'),
    draft: checked(formData, 'draft'),
    demo: checked(formData, 'demo'),
    date: text(formData, 'date'),
    categoryKey: text(formData, 'categoryKey'),
    author: text(formData, 'author'),
    readingTime: Number.parseInt(text(formData, 'readingTime'), 10),
    image: text(formData, 'image'),
    gallery: parseGallery(formData),
    fr: {
      title: text(formData, 'fr_title'),
      summary: text(formData, 'fr_summary'),
      imageAlt: text(formData, 'fr_imageAlt'),
      seoTitle: text(formData, 'fr_seoTitle'),
      seoDescription: text(formData, 'fr_seoDescription'),
      body: text(formData, 'fr_body'),
    },
    en: {
      title: text(formData, 'en_title'),
      summary: text(formData, 'en_summary'),
      imageAlt: text(formData, 'en_imageAlt'),
      seoTitle: text(formData, 'en_seoTitle'),
      seoDescription: text(formData, 'en_seoDescription'),
      body: text(formData, 'en_body'),
    },
  };
}

function submittedValues(input: ArticleInput): SubmittedValues {
  return {
    key: input.key,
    mode: input.mode,
    draft: input.draft,
    demo: input.demo,
    date: input.date,
    categoryKey: input.categoryKey,
    author: input.author,
    readingTime: input.readingTime,
    image: input.image,
    gallery: input.gallery,
    fr: { ...input.fr, slug: input.frSlug },
    en: { ...input.en, slug: input.enSlug },
  };
}

/** Revalide tout le site : les listes blog/insights et les fiches dépendent du contenu. */
function revalidateSite(): void {
  revalidatePath('/', 'layout');
}

export async function saveArticleAction(
  _previous: ActionState,
  formData: FormData,
): Promise<ActionState> {
  await requireAdmin();

  const input = parseInput(formData);
  if (input.mode === 'update' && (!input.key || !(await findArticlePair(input.key)))) {
    return {
      errors: ['Article introuvable : il a peut-être été supprimé.'],
      revision: Date.now(),
      values: submittedValues(input),
    };
  }

  const result = await saveArticle(input);
  if (!result.ok) {
    return { errors: result.errors, revision: Date.now(), values: submittedValues(input) };
  }

  revalidateSite();
  redirect(`/admin/articles/${encodeURIComponent(result.key)}?saved=1`);
}

export async function deleteArticleAction(formData: FormData): Promise<void> {
  await requireAdmin();
  const key = text(formData, 'key');
  if (key) await deleteArticle(key);

  revalidateSite();
  redirect('/admin/articles?deleted=1');
}
