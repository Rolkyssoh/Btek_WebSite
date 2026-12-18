import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import type { Locale } from '@/content/schema';
import type { ArticleView } from '@/lib/articles';
import type { BlogCopy } from '@/content/pages/blog';
import { entryPath } from '@/lib/paths';
import { LinkedInIcon, YouTubeIcon, XSocialIcon } from '@/components/ui/social-icons';

type ArticleEntry = ArticleView;

/** Titre de page avec la barre d'accent verticale (référence blog). */
export function BlogHeader({ title }: { title: string }) {
  return (
    <header>
      <h1 className="flex items-center gap-4 font-display text-4xl font-semibold tracking-tight text-ink sm:text-5xl">
        <span aria-hidden="true" className="inline-block h-10 w-1.5 rounded-full bg-gold sm:h-12" />
        {title}
      </h1>
    </header>
  );
}

/** Article à la une : grande carte image à gauche, texte à droite. */
export function FeaturedPost({
  entry,
  locale,
  copy,
}: {
  entry: ArticleEntry;
  locale: Locale;
  copy: BlogCopy;
}) {
  const href = `/${locale}/insights/${entry.data.slug}`;

  return (
    <section aria-label={copy.featuredLabel} className="mt-14">
      <p className="text-xs font-semibold uppercase tracking-[0.16em] text-muted">
        {copy.featuredLabel}
      </p>
      <Link
        href={href}
        className="group mt-5 grid gap-6 md:grid-cols-[1.1fr_0.9fr] md:items-center md:gap-8"
      >
        <span className="relative block aspect-[16/11] overflow-hidden rounded-2xl bg-line">
          <Image
            src={entry.data.image}
            alt={entry.data.imageAlt}
            fill
            priority
            sizes="(min-width: 1024px) 560px, 100vw"
            className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
          />
        </span>
        <span className="block">
          <span className="inline-flex rounded-full bg-brand/10 px-3 py-1 text-xs font-medium text-brand">
            {entry.data.category}
          </span>
          <h2 className="mt-4 font-display text-2xl font-semibold leading-snug text-ink transition-colors group-hover:text-brand sm:text-3xl">
            {entry.data.title}
          </h2>
          <span className="mt-3 block line-clamp-3 text-sm leading-relaxed text-muted sm:text-base">
            {entry.data.summary}
          </span>
          <span className="mt-4 block text-xs font-medium uppercase tracking-[0.14em] text-muted">
            {entry.data.readingTime} {copy.readingTime}
          </span>
        </span>
      </Link>
    </section>
  );
}

/** Carte d'article du flux : image, puis titre (le lien reste accessible). */
export function BlogCard({ entry, locale, copy }: { entry: ArticleEntry; locale: Locale; copy: BlogCopy }) {
  return (
    <Link href={`/${locale}/insights/${entry.data.slug}`} className="group flex flex-col">
      <span className="relative block aspect-[16/10] overflow-hidden rounded-xl bg-line">
        <Image
          src={entry.data.image}
          alt={entry.data.imageAlt}
          fill
          sizes="(min-width: 1024px) 300px, (min-width: 640px) 45vw, 90vw"
          className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
        />
        <span aria-hidden="true" className="absolute inset-x-0 bottom-0 h-1 bg-gold/80" />
      </span>
      <h3 className="mt-4 line-clamp-2 font-display text-lg font-medium leading-snug text-ink transition-colors group-hover:text-brand">
        {entry.data.title}
      </h3>
      <span className="sr-only">{copy.readArticle}</span>
    </Link>
  );
}

/** Bloc d'une thématique : titre, grille de trois cartes, lien vers la catégorie. */
export function CategoryBlock({
  categoryKey,
  label,
  entries,
  locale,
  copy,
  categoryHref,
}: {
  categoryKey: string;
  label: string;
  entries: ArticleEntry[];
  locale: Locale;
  copy: BlogCopy;
  categoryHref: string;
}) {
  if (entries.length === 0) return null;

  return (
    <section aria-labelledby={`blog-cat-${categoryKey}`} className="mt-16">
      <div className="flex items-center gap-3">
        <span aria-hidden="true" className="h-7 w-1 rounded-full bg-gold" />
        <h2
          id={`blog-cat-${categoryKey}`}
          className="font-display text-2xl font-semibold text-ink"
        >
          {label}
        </h2>
      </div>
      <div className="mt-7 grid gap-x-6 gap-y-9 sm:grid-cols-2 lg:grid-cols-3">
        {entries.map((entry) => (
          <BlogCard key={entry.data.slug} entry={entry} locale={locale} copy={copy} />
        ))}
      </div>
      <Link
        href={categoryHref}
        className="link-arrow mt-7 inline-flex text-sm font-medium text-brand"
      >
        {copy.allCategory(label)}
      </Link>
    </section>
  );
}

/** Colonne latérale : thématiques, newsletter, réseaux, articles à la une. */
export function BlogSidebar({
  categories,
  latest,
  locale,
  copy,
  contactHref,
  categoryHref,
}: {
  categories: { key: string; label: string }[];
  latest: ArticleEntry[];
  locale: Locale;
  copy: BlogCopy;
  contactHref: string;
  categoryHref: (key: string) => string;
}) {
  return (
    <aside className="space-y-10 lg:sticky lg:top-28 lg:self-start">
      <nav aria-labelledby="blog-themes">
        <h2
          id="blog-themes"
          className="text-xs font-semibold uppercase tracking-[0.16em] text-muted"
        >
          {copy.sidebar.themes}
        </h2>
        <ul className="mt-4 border-t border-line">
          {categories.map((category) => (
            <li key={category.key} className="border-b border-line">
              <Link
                href={categoryHref(category.key)}
                className="flex items-center justify-between gap-3 py-3 text-sm text-ink-soft transition-colors hover:text-brand"
              >
                {category.label}
                <ArrowRight className="size-3.5 shrink-0 opacity-60" aria-hidden="true" />
              </Link>
            </li>
          ))}
        </ul>
      </nav>

      <div className="rounded-2xl bg-night p-6">
        <h2 className="font-display text-lg font-semibold text-gold">
          {copy.sidebar.newsletterTitle}
        </h2>
        <p className="mt-3 text-sm leading-relaxed text-white/75">
          {copy.sidebar.newsletterBody}
        </p>
        <Link
          href={contactHref}
          className="mt-5 inline-flex min-h-11 items-center rounded-full bg-gold px-4 text-sm font-semibold text-night transition-colors hover:bg-gold-bright"
        >
          {copy.sidebar.newsletterCta}
        </Link>
      </div>

      <section aria-labelledby="blog-social">
        <h2
          id="blog-social"
          className="text-xs font-semibold uppercase tracking-[0.16em] text-muted"
        >
          {copy.sidebar.social}
        </h2>
        <div className="mt-4 flex items-center gap-2">
          <a
            href="https://www.linkedin.com"
            target="_blank"
            rel="noreferrer noopener"
            aria-label="LinkedIn"
            className="inline-flex size-10 items-center justify-center rounded-full border border-line text-ink-soft transition-colors hover:border-brand hover:text-brand"
          >
            <LinkedInIcon className="size-4" />
          </a>
          <a
            href="https://x.com"
            target="_blank"
            rel="noreferrer noopener"
            aria-label="X"
            className="inline-flex size-10 items-center justify-center rounded-full border border-line text-ink-soft transition-colors hover:border-brand hover:text-brand"
          >
            <XSocialIcon className="size-4" />
          </a>
          <a
            href="https://www.youtube.com"
            target="_blank"
            rel="noreferrer noopener"
            aria-label="YouTube"
            className="inline-flex size-10 items-center justify-center rounded-full border border-line text-ink-soft transition-colors hover:border-brand hover:text-brand"
          >
            <YouTubeIcon className="size-4" />
          </a>
        </div>
      </section>

      {latest.length > 0 ? (
        <section aria-labelledby="blog-closeup">
          <h2
            id="blog-closeup"
            className="text-xs font-semibold uppercase tracking-[0.16em] text-muted"
          >
            {copy.sidebar.closeUp}
          </h2>
          <ul className="mt-4 border-t border-line">
            {latest.map((entry) => (
              <li key={entry.data.slug} className="border-b border-line">
                <Link
                  href={`/${locale}/insights/${entry.data.slug}`}
                  className="block py-3 text-sm leading-snug text-ink-soft line-clamp-2 transition-colors hover:text-brand"
                >
                  {entry.data.title}
                </Link>
              </li>
            ))}
          </ul>
        </section>
      ) : null}
    </aside>
  );
}
