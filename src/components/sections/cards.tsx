import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import type { ContentEntry } from '@/content/schema';
import type { Locale } from '@/content/schema';
import { getByTranslationKey } from '@/content';
import { entryPath } from '@/lib/paths';
import { cn } from '@/lib/utils';
import { Icon, hasIcon } from '@/components/ui/icon';
import { Badge, StatusBadge } from '@/components/ui/badge';
import { DemoBadge } from '@/components/ui/demo-badge';

/** Libellés des cartes, par langue (les cartes sont rendues côté serveur). */
const cardCopy = {
  fr: {
    discover: 'Découvrir',
    discoverExpertise: "Découvrir l'expertise",
    requestDemo: 'Demander une démo',
    seeCase: "Voir l'étude de cas",
  },
  en: {
    discover: 'Discover',
    discoverExpertise: 'Explore the expertise',
    requestDemo: 'Request a demo',
    seeCase: 'View case study',
  },
} satisfies Record<Locale, Record<string, string>>;

type ExpertiseEntry = ContentEntry<'expertises'>;
type SecteurEntry = ContentEntry<'secteurs'>;
type SolutionEntry = ContentEntry<'solutions'>;
type RealisationEntry = ContentEntry<'realisations'>;
type ArticleEntry = ContentEntry<'articles'>;

/** Carte expertise — variante sombre « feature » (bento) ou claire. */
export function ExpertiseCard({
  entry,
  locale,
  variant = 'default',
  className,
}: {
  entry: ExpertiseEntry;
  locale: Locale;
  variant?: 'default' | 'feature';
  className?: string;
}) {
  const href = entryPath(locale, 'expertises', entry.data.slug);
  const iconName = hasIcon(entry.data.icon) ? entry.data.icon : 'sparkles';

  if (variant === 'feature') {
    return (
      <Link
        href={href}
        className={cn(
          'band-gradient night-pattern group relative flex flex-col justify-between overflow-hidden rounded-2xl p-6 transition-transform duration-200 hover:-translate-y-0.5 md:p-7',
          className,
        )}
      >
        <div>
          <span className="inline-flex size-12 items-center justify-center rounded-xl border border-white/15 bg-white/[0.08] text-gold">
            <Icon name={iconName} className="size-6" />
          </span>
          <h3 className="mt-5 font-display text-xl font-semibold text-white md:text-2xl">
            {entry.data.title}
          </h3>
          <p className="mt-2.5 text-sm leading-relaxed text-white/70">{entry.data.summary}</p>
          <ul className="mt-5 space-y-2 border-t border-white/15 pt-5">
            {entry.data.services.slice(0, 3).map((service) => (
              <li key={service} className="flex items-start gap-2 text-[0.8125rem] leading-relaxed text-white/75">
                <span className="mt-1 inline-block size-1.5 shrink-0 rotate-45 bg-gold" aria-hidden="true" />
                {service}
              </li>
            ))}
          </ul>
        </div>
        <span className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-gold-bright">
          {cardCopy[locale].discoverExpertise}
          <span className="inline-flex size-8 items-center justify-center rounded-full border border-white/25 transition-colors group-hover:border-gold group-hover:text-white">
            <ArrowRight className="size-4" aria-hidden="true" />
          </span>
        </span>
      </Link>
    );
  }

  return (
    <Link
      href={href}
      className={cn(
        'card-surface card-interactive group flex flex-col p-6',
        className,
      )}
    >
      <span className="inline-flex size-11 items-center justify-center rounded-xl bg-night text-gold">
        <Icon name={iconName} className="size-5" />
      </span>
      <h3 className="mt-4 font-display text-lg font-semibold text-ink group-hover:text-brand">
        {entry.data.title}
      </h3>
      <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">{entry.data.summary}</p>
      <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-brand">
        {entry.data.services.slice(0, 1)}
        <ArrowRight
          className="size-4 transition-transform group-hover:translate-x-0.5"
          aria-hidden="true"
        />
      </span>
    </Link>
  );
}

/** Carte secteur — visuel + pastille d'icône (maquettes 01 et 03). */
export function SecteurCard({
  entry,
  locale,
  detailed = false,
  labels,
  className,
}: {
  entry: SecteurEntry;
  locale: Locale;
  detailed?: boolean;
  /** Libellés de la variante détaillée, à fournir localisés par l'appelant. */
  labels?: { painPoints?: string; solutions?: string; discoverPrefix?: string };
  className?: string;
}) {
  const painPointsLabel = labels?.painPoints ?? 'Points de douleur';
  const solutionsLabel = labels?.solutions ?? 'Nos solutions';
  const discoverPrefix = labels?.discoverPrefix ?? 'Découvrir nos solutions';
  const href = entryPath(locale, 'secteurs', entry.data.slug);
  const iconName = hasIcon(entry.data.icon) ? entry.data.icon : 'building-2';

  return (
    <article className={cn('card-surface card-interactive group overflow-hidden', className)}>
      <Link href={href} className="block focus-visible:outline-2 focus-visible:outline-offset-2">
        <div className="relative aspect-[16/10] overflow-hidden bg-bg-alt">
          <Image
            src={entry.data.image}
            alt={entry.data.imageAlt}
            fill
            sizes="(min-width: 1024px) 20vw, (min-width: 768px) 33vw, 90vw"
            className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
          />
          <span className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-black/35 to-transparent" aria-hidden="true" />
          <span className="absolute bottom-3 left-4 inline-flex size-10 items-center justify-center rounded-xl bg-white/95 text-night shadow-md">
            <Icon name={iconName} className="size-5" />
          </span>
          {entry.data.demo ? <DemoBadge className="absolute right-3 top-3" /> : null}
        </div>
        <div className="p-5">
          <h3 className="font-display text-lg font-semibold leading-snug text-ink group-hover:text-brand">
            {entry.data.title}
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-muted">{entry.data.summary}</p>
        </div>
      </Link>

      {detailed ? (
        <div className="space-y-4 border-t border-line px-5 pb-5 pt-4">
          <div>
            <p className="text-[0.6875rem] font-semibold uppercase tracking-[0.12em] text-muted-2">
              {painPointsLabel}
            </p>
            <ul className="mt-2 space-y-1.5">
              {entry.data.challenges.slice(0, 3).map((item) => (
                <li key={item} className="flex items-start gap-2 text-xs leading-relaxed text-ink-soft">
                  <span className="mt-1.5 inline-block size-1.5 shrink-0 rotate-45 bg-terracotta" aria-hidden="true" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="text-[0.6875rem] font-semibold uppercase tracking-[0.12em] text-muted-2">
              {solutionsLabel}
            </p>
            <ul className="mt-2 space-y-1.5">
              {entry.data.useCases.slice(0, 3).map((item) => (
                <li key={item.title} className="flex items-start gap-2 text-xs leading-relaxed text-ink-soft">
                  <span className="mt-1 inline-flex size-3.5 shrink-0 items-center justify-center rounded-full bg-brand-soft text-brand">
                    <svg viewBox="0 0 10 10" className="size-2 fill-none stroke-current" strokeWidth="2">
                      <path d="M1.6 5.2 4 7.6 8.4 2.4" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </span>
                  {item.title}
                </li>
              ))}
            </ul>
          </div>
          <Link href={href} className="link-arrow text-sm">
            {discoverPrefix} {entry.data.title}
            <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
        </div>
      ) : null}
    </article>
  );
}

/** Carte solution — statut de maturité explicite (CDC §05). */
export function SolutionCard({
  entry,
  locale,
  className,
}: {
  entry: SolutionEntry;
  locale: Locale;
  className?: string;
}) {
  const href = entryPath(locale, 'solutions', entry.data.slug);
  const labels = cardCopy[locale];

  return (
    <article className={cn('card-surface card-interactive flex flex-col overflow-hidden', className)}>
      <Link href={href} className="block">
        <div className="relative aspect-[16/10] overflow-hidden bg-bg-alt">
          <Image
            src={entry.data.image}
            alt={entry.data.imageAlt}
            fill
            sizes="(min-width: 1024px) 24vw, (min-width: 768px) 45vw, 90vw"
            className="object-cover transition-transform duration-300 hover:scale-[1.03]"
          />
          <StatusBadge status={entry.data.status} locale={locale} className="absolute left-3 top-3 bg-surface/95 backdrop-blur" />
        </div>
      </Link>
      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-center gap-2">
          <span className="inline-flex size-8 items-center justify-center rounded-lg bg-night text-gold">
            <Icon name="sparkles" className="size-4" />
          </span>
          <h3 className="font-display text-lg font-semibold text-ink">{entry.data.title}</h3>
        </div>
        <p className="mt-2 text-sm leading-relaxed text-muted">{entry.data.summary}</p>
        <ul className="mt-4 space-y-2">
          {entry.data.features.slice(0, 4).map((feature) => (
            <li key={feature} className="flex items-start gap-2 text-xs leading-relaxed text-ink-soft">
              <span className="mt-0.5 inline-flex size-3.5 shrink-0 items-center justify-center rounded-full bg-emerald/15 text-success">
                <svg viewBox="0 0 10 10" className="size-2 fill-none stroke-current" strokeWidth="2">
                  <path d="M1.6 5.2 4 7.6 8.4 2.4" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </span>
              {feature}
            </li>
          ))}
        </ul>
        <div className="mt-5 flex flex-wrap gap-2 pt-1">
          <Link href={href} className="link-arrow text-sm">
            {labels.discover}
            <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
          <Link
            href={href}
            className="ml-auto inline-flex min-h-9 items-center rounded-lg border border-line-strong px-3 text-xs font-semibold text-ink transition-colors hover:border-brand hover:text-brand"
          >
            {labels.requestDemo}
          </Link>
        </div>
      </div>
    </article>
  );
}

/** Carte étude de cas — résultats chiffrés marqués comme démonstration. */
export function CaseCard({
  entry,
  locale,
  className,
}: {
  entry: RealisationEntry;
  locale: Locale;
  className?: string;
}) {
  const href = entryPath(locale, 'realisations', entry.data.slug);
  const labels = cardCopy[locale];
  const secteur = getByTranslationKey('secteurs', locale, entry.data.sector);
  const secteurLabel = secteur?.data.title ?? entry.data.sector.replace(/-/g, ' ');

  return (
    <article className={cn('card-surface card-interactive group flex flex-col overflow-hidden', className)}>
      <Link href={href} className="flex flex-1 flex-col">
        <div className="relative aspect-[16/9] overflow-hidden bg-bg-alt">
          <Image
            src={entry.data.image}
            alt={entry.data.imageAlt}
            fill
            sizes="(min-width: 1024px) 32vw, (min-width: 768px) 48vw, 90vw"
            className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
          />
          <span className="absolute left-3 top-3 inline-flex items-center gap-1.5 rounded-full bg-black/55 px-2.5 py-1 text-[0.6875rem] font-semibold uppercase tracking-wide text-white backdrop-blur">
            {secteurLabel}
          </span>
        </div>
        <div className="flex flex-1 flex-col p-5">
          <h3 className="font-display text-base font-semibold leading-snug text-ink group-hover:text-brand">
            {entry.data.title}
          </h3>
          <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-muted">{entry.data.summary}</p>
          {entry.data.results.length > 0 ? (
            <dl className="mt-4 grid grid-cols-2 gap-2 border-t border-line pt-4">
              {entry.data.results.slice(0, 2).map((result) => (
                <div key={result.label}>
                  <dd className="font-display text-lg font-semibold text-brand">{result.value}</dd>
                  <dt className="text-[0.6875rem] leading-snug text-muted">{result.label}</dt>
                </div>
              ))}
            </dl>
          ) : null}
          <span className="mt-auto inline-flex items-center gap-2 pt-4 text-sm font-semibold text-brand">
            {labels.seeCase}
            <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
          </span>
        </div>
      </Link>
    </article>
  );
}

/** Carte article (Insights, P1). */
export function ArticleCard({
  entry,
  locale,
  className,
}: {
  entry: ArticleEntry;
  locale: Locale;
  className?: string;
}) {
  const href = entryPath(locale, 'articles', entry.data.slug);
  const formatted = new Intl.DateTimeFormat(locale === 'fr' ? 'fr-FR' : 'en-GB', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  }).format(new Date(entry.data.date));

  return (
    <article className={cn('card-surface card-interactive group flex flex-col overflow-hidden', className)}>
      <Link href={href} className="flex flex-1 flex-col">
        <div className="relative aspect-[16/9] overflow-hidden bg-bg-alt">
          <Image
            src={entry.data.image}
            alt={entry.data.imageAlt}
            fill
            sizes="(min-width: 1024px) 30vw, 90vw"
            className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
          />
          <Badge tone="brand" className="absolute left-3 top-3 bg-surface/95 text-brand-strong backdrop-blur">
            {entry.data.category}
          </Badge>
        </div>
        <div className="flex flex-1 flex-col p-5">
          <h3 className="font-display text-base font-semibold leading-snug text-ink group-hover:text-brand">
            {entry.data.title}
          </h3>
          <div className="mt-auto flex items-center gap-3 pt-4 text-xs text-muted">
            <span>{formatted}</span>
            <span aria-hidden="true">·</span>
            <span>
              {entry.data.readingTime} {locale === 'fr' ? 'min de lecture' : 'min read'}
            </span>
          </div>
        </div>
      </Link>
    </article>
  );
}
