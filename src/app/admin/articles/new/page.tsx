import { requireAdmin } from '@/lib/admin/auth';
import { BLOG_CATEGORIES } from '@/content/categories';
import { todayIso } from '@/lib/admin/articles';
import { articleImages } from '@/lib/admin/images';
import { ArticleForm, type ArticleFormValues } from '@/components/admin/article-form';

export const dynamic = 'force-dynamic';

const EMPTY_LOCALE = {
  title: '',
  slug: '',
  summary: '',
  imageAlt: '',
  seoTitle: '',
  seoDescription: '',
  body: '',
};

export default async function NewArticlePage() {
  await requireAdmin();

  const initial: ArticleFormValues = {
    key: '',
    mode: 'create',
    draft: true,
    demo: true,
    date: todayIso(),
    categoryKey: BLOG_CATEGORIES[0]?.key ?? 'transformation-digitale',
    author: 'Équipe BANTU-TEK',
    readingTime: 5,
    image: '/images/blog/',
    gallery: [],
    fr: { ...EMPTY_LOCALE },
    en: { ...EMPTY_LOCALE },
  };

  return (
    <ArticleForm
      initial={initial}
      categories={BLOG_CATEGORIES.map((category) => ({ key: category.key, label: category.fr }))}
      images={articleImages()}
    />
  );
}
