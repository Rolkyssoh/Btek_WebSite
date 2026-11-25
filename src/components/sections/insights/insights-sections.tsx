import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import type { ContentEntry, Locale } from '@/content/schema';
import type { InsightsCopy } from '@/content/pages/insights';
import { entryPath } from '@/lib/paths';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';

type ArticleEntry = ContentEntry<'articles'>;

/** Date éditoriale longue, cohérente avec la locale de la page. */
export function formatArticleDate(date: string, locale: Locale): string {
  return new Intl.DateTimeFormat(locale === 'fr' ? 'fr-FR' : 'en-GB', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(new Date(`${date}T00:00:00Z`));
}

/** Article à la une de la liste Insights (grande carte horizontale). */
export function FeaturedArticle({
  entry,
  locale,
  copy,
}: {
  entry: ArticleEntry;
  locale: Locale;
  copy: InsightsCopy;
}) {
  const href = entryPath(locale, 'articles', entry.data.slug);

  return (
    <article className="card-surface overflow-hidden">
      <div className="grid md:grid-cols-2">
        <div className="relative aspect-[16/10] bg-bg-alt md:h-full md:aspect-auto md:min-h-[280px]">
          <Image
            src={entry.data.image}
            alt={entry.data.imageAlt}
            fill
            sizes="(min-width: 768px) 46vw, 92vw"
            className="object-cover"
          />
          <Badge
            tone="brand"
            className="absolute left-3 top-3 bg-surface/95 text-brand-strong backdrop-blur"
          >
            {entry.data.category}
          </Badge>
        </div>

        <div className="p-6 md:p-8">
          <span className="eyebrow">{copy.list.featuredEyebrow}</span>
          <h3 className="display-3 mt-3 text-ink">
            <Link href={href} className="transition-colors hover:text-brand">
              {entry.data.title}
            </Link>
          </h3>
          <p className="mt-3 text-sm leading-relaxed text-muted">{entry.data.summary}</p>
          <div className="mt-5 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-muted">
            <span>{entry.data.author}</span>
            <span aria-hidden="true">·</span>
            <time dateTime={entry.data.date}>{formatArticleDate(entry.data.date, locale)}</time>
            <span aria-hidden="true">·</span>
            <span>
              {entry.data.readingTime} {copy.detail.readingSuffix}
            </span>
          </div>
          <div className="mt-6">
            <Button asChild>
              <Link href={href}>
                {copy.list.readArticle}
                <ArrowUpRight className="size-4" aria-hidden="true" />
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </article>
  );
}
