'use server';

import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';
import { requireAdmin } from '@/lib/admin/auth';
import {
  deleteArticle,
  findArticlePair,
  saveArticle,
  type ArticleInput,
} from '@/lib/admin/articles';

export type ActionState = { errors: string[] } | null;

function text(formData: FormData, name: string): string {
  const value = formData.get(name);
  return typeof value === 'string' ? value.trim() : '';
}

function checked(formData: FormData, name: string): boolean {
  const value = formData.get(name);
  return value === 'on' || value === '1';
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
    imageAlt: text(formData, 'imageAlt'),
    fr: {
      title: text(formData, 'fr_title'),
      summary: text(formData, 'fr_summary'),
      seoTitle: text(formData, 'fr_seoTitle'),
      seoDescription: text(formData, 'fr_seoDescription'),
      body: text(formData, 'fr_body'),
    },
    en: {
      title: text(formData, 'en_title'),
      summary: text(formData, 'en_summary'),
      seoTitle: text(formData, 'en_seoTitle'),
      seoDescription: text(formData, 'en_seoDescription'),
      body: text(formData, 'en_body'),
    },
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
  if (input.mode === 'update' && (!input.key || !findArticlePair(input.key))) {
    return { errors: ['Article introuvable : il a peut-être été supprimé.'] };
  }

  const result = saveArticle(input);
  if (!result.ok) return { errors: result.errors };

  revalidateSite();
  redirect(`/admin/articles/${encodeURIComponent(result.key)}?saved=1`);
}

export async function deleteArticleAction(formData: FormData): Promise<void> {
  await requireAdmin();
  const key = text(formData, 'key');
  if (key) deleteArticle(key);

  revalidateSite();
  redirect('/admin/articles?deleted=1');
}
