import type { Metadata } from 'next';
import Link from 'next/link';
import { hasLocale } from 'next-intl';
import { setRequestLocale } from 'next-intl/server';
import { notFound } from 'next/navigation';
import { ArrowLeft } from 'lucide-react';
import type { Locale } from '@/content/schema';
import { getCollection } from '@/content';
import { BLOG_CATEGORIES, blogCategory, blogCategoryDescription } from '@/content/categories';
import { blogCopy } from '@/content/pages/blog';
import { routing } from '@/i18n/routing';
import { pagePaths } from '@/lib/page-paths';
import { buildMetadata, breadcrumbJsonLd, JsonLdScript } from '@/lib/seo';
import { Section, Container } from '@/components/ui/section';
import { CtaBand } from '@/components/sections/cta-band';
import { BlogHeader, BlogCard } from '@/components/sections/blog/blog-sections';

export function generateStaticParams() {
  return BLOG_CATEGORIES.flatMap((category) => [
    { locale: 'fr', slug: category.key },
    { locale: 'en', slug: category.key },
  ]);
}

export const dynamicParams = false;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale, slug } = await params;
  const l = (hasLocale(routing.locales, locale) ? locale : routing.defaultLocale) as Locale;
  const category = blogCategory(slug);
  const label = category ? category[l] : slug;
  const copy = blogCopy[l];
  const description = blogCategoryDescription(slug, l) || copy.meta.description;

  return buildMetadata({
    locale: l,
    title: `${label} — Blog`,
    description,
    paths: { fr: `/blog/categorie/${slug}`, en: `/blog/categorie/${slug}` },
  });
}

export default async function BlogCategoryPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  const l = locale as Locale;
  const category = blogCategory(slug);
  if (!category) notFound();
  setRequestLocale(l);

  const copy = blogCopy[l];
  const articles = [...getCollection('articles', l)]
    .filter((entry) => entry.data.categoryKey === slug)
    .sort((a, b) => b.data.date.localeCompare(a.data.date));
  const description = blogCategoryDescription(slug, l);

  return (
    <>
      <Section>
        <Container>
          <nav aria-label="Fil d’Ariane" className="text-sm text-muted">
            <Link href={`/${l}${pagePaths.blog[l]}`} className="transition-colors hover:text-brand">
              {copy.breadcrumb}
            </Link>
            <span aria-hidden="true"> / </span>
            <span className="text-ink-soft">{category[l]}</span>
          </nav>

          <div className="mt-6">
            <BlogHeader title={category[l]} />
          </div>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted">{description}</p>
          <p className="mt-2 text-xs font-medium uppercase tracking-[0.14em] text-muted">
            {copy.category.count(articles.length)}
          </p>

          {articles.length > 0 ? (
            <div className="mt-10 grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
              {articles.map((entry) => (
                <BlogCard key={entry.data.slug} entry={entry} locale={l} copy={copy} />
              ))}
            </div>
          ) : (
            <p className="mt-10 text-base text-muted">{copy.category.empty}</p>
          )}

          <p className="mt-12">
            <Link
              href={`/${l}${pagePaths.blog[l]}`}
              className="link-arrow inline-flex items-center gap-2 text-sm font-medium text-brand"
            >
              <ArrowLeft className="size-4" aria-hidden="true" />
              {copy.category.back}
            </Link>
          </p>
        </Container>
      </Section>

      <CtaBand
        title={copy.cta.title}
        accent={copy.cta.accent}
        body={copy.cta.body}
        ctaLabel={copy.cta.label}
        ctaHref={`/${l}/contact`}
        secondary={{
          label: copy.cta.secondary.label,
          href: `/${l}${copy.cta.secondary.href}`,
        }}
      />

      <JsonLdScript
        data={breadcrumbJsonLd(
          [
            { name: copy.breadcrumbHome, path: '/' },
            { name: copy.breadcrumb, path: pagePaths.blog[l] },
            { name: category[l], path: `/blog/categorie/${slug}` },
          ],
          l,
        )}
      />
    </>
  );
}
