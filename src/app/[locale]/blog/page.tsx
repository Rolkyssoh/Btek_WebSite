import type { Metadata } from 'next';
import { hasLocale } from 'next-intl';
import { setRequestLocale } from 'next-intl/server';
import { notFound } from 'next/navigation';
import type { Locale } from '@/content/schema';
import { getCollection } from '@/content';
import { BLOG_CATEGORIES } from '@/content/categories';
import { blogCopy } from '@/content/pages/blog';
import { routing } from '@/i18n/routing';
import { pagePaths } from '@/lib/page-paths';
import { buildMetadata, breadcrumbJsonLd, JsonLdScript } from '@/lib/seo';import { Section, Container } from '@/components/ui/section';
import { CtaBand } from '@/components/sections/cta-band';
import {
  BlogHeader,
  FeaturedPost,
  CategoryBlock,
  BlogSidebar,
} from '@/components/sections/blog/blog-sections';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const l = (hasLocale(routing.locales, locale) ? locale : routing.defaultLocale) as Locale;
  const copy = blogCopy[l];

  return buildMetadata({
    locale: l,
    title: copy.meta.title,
    description: copy.meta.description,
    paths: pagePaths.blog,
  });
}

export default async function BlogPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  const l = locale as Locale;
  setRequestLocale(l);

  const copy = blogCopy[l];

  const articles = [...getCollection('articles', l)].sort((a, b) =>
    b.data.date.localeCompare(a.data.date),
  );
  const featured = articles[0];
  const groups = BLOG_CATEGORIES.map((category) => ({
    key: category.key,
    label: category[l],
    entries: articles.filter((entry) => entry.data.categoryKey === category.key),
  })).filter((group) => group.entries.length > 0);

  const categoryHref = (key: string) => `/${l}/blog/categorie/${key}`;

  return (
    <>
      <Section>
        <Container>
          <div className="grid gap-14 lg:grid-cols-[minmax(0,1fr)_18rem] xl:gap-20">
            <div>
              <BlogHeader title={copy.hero.title} />
              {featured ? <FeaturedPost entry={featured} locale={l} copy={copy} /> : null}
              {groups.map((group) => (
                <CategoryBlock
                  key={group.key}
                  categoryKey={group.key}
                  label={group.label}
                  entries={group.entries}
                  locale={l}
                  copy={copy}
                  categoryHref={categoryHref(group.key)}
                />
              ))}
            </div>
            <BlogSidebar
              categories={BLOG_CATEGORIES.map((category) => ({
                key: category.key,
                label: category[l],
              }))}
              latest={articles.slice(0, 4)}
              locale={l}
              copy={copy}
              contactHref={`/${l}/contact?service=autre`}
              categoryHref={categoryHref}
            />
          </div>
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
          ],
          l,
        )}
      />
    </>
  );
}
