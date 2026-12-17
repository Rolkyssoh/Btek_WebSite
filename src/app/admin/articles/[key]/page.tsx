import Link from 'next/link';
import { notFound } from 'next/navigation';
import { requireAdmin } from '@/lib/admin/auth';
import { BLOG_CATEGORIES } from '@/content/categories';
import {
  articleFields,
  entryMeta,
  findArticlePair,
  galleryRowsFromPair,
} from '@/lib/admin/articles';
import { articleImages } from '@/lib/admin/images';
import { ArticleForm, type ArticleFormValues } from '@/components/admin/article-form';
import { DeleteArticleButton } from '@/components/admin/delete-article-button';

export const dynamic = 'force-dynamic';

export default async function EditArticlePage({
  params,
  searchParams,
}: {
  params: Promise<{ key: string }>;
  searchParams: Promise<{ saved?: string }>;
}) {
  await requireAdmin();

  const { key } = await params;
  const pair = await findArticlePair(decodeURIComponent(key));
  if (!pair) notFound();

  const { saved } = await searchParams;
  const fr = articleFields(pair.fr);
  const en = articleFields(pair.en);
  const meta = entryMeta(pair.fr ?? pair.en);
  const draft = pair.fr?.data.draft === true || pair.en?.data.draft === true;
  const title = fr.title || en.title || pair.key;

  const initial: ArticleFormValues = {
    key: pair.key,
    mode: 'update',
    draft,
    demo: meta.demo,
    date: meta.date,
    categoryKey: meta.categoryKey || BLOG_CATEGORIES[0]?.key || 'transformation-digitale',
    author: meta.author,
    readingTime: meta.readingTime,
    image: meta.image,
    gallery: galleryRowsFromPair(pair.fr, pair.en),
    fr: { ...fr, slug: pair.fr?.slug ?? '' },
    en: { ...en, slug: pair.en?.slug ?? '' },
  };

  return (
    <div>
      <ArticleForm
        initial={initial}
        categories={BLOG_CATEGORIES.map((category) => ({ key: category.key, label: category.fr }))}
        images={articleImages()}
        saved={saved === '1'}
      />

      <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-line pt-6">
        <div className="flex flex-wrap items-center gap-3 text-sm">
          <span className="text-muted">Aperçu :</span>
          {pair.fr ? (
            <Link
              href={`/fr/insights/${pair.fr.slug}`}
              className="font-medium text-brand hover:underline"
            >
              FR
            </Link>
          ) : null}
          {pair.en ? (
            <Link
              href={`/en/insights/${pair.en.slug}`}
              className="font-medium text-brand hover:underline"
            >
              EN
            </Link>
          ) : null}
          {draft ? (
            <span className="text-xs text-muted">(brouillon : aperçu public indisponible)</span>
          ) : null}
        </div>
        <DeleteArticleButton articleKey={pair.key} title={title} />
      </div>
    </div>
  );
}
