import Image from 'next/image';
import Link from 'next/link';
import type { ReactNode } from 'react';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import type { ContentEntry, Locale } from '@/content/schema';
import type { RealisationsCopy } from '@/content/pages/realisations';
import { entryPath } from '@/lib/paths';
import { cn } from '@/lib/utils';
import { Section, Container, SectionHeading } from '@/components/ui/section';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { DemoBadge } from '@/components/ui/demo-badge';
import { Icon, hasIcon } from '@/components/ui/icon';
import { CaseCard } from '@/components/sections/cards';

type RealisationEntry = ContentEntry<'realisations'>;

export type SectorOption = { key: string; title: string };

/** Filtre par secteur : simple navigation par liens, sans JavaScript dédié. */
export function SectorFilter({
  hrefFor,
  sectors,
  active,
  label,
  allLabel,
}: {
  hrefFor: (key?: string) => string;
  sectors: SectorOption[];
  active?: string;
  label: string;
  allLabel: string;
}) {
  return (
    <nav aria-label={label}>
      <ul className="flex flex-wrap gap-2">
        <li>
          <FilterPill href={hrefFor()} active={!active}>
            {allLabel}
          </FilterPill>
        </li>
        {sectors.map((sector) => (
          <li key={sector.key}>
            <FilterPill href={hrefFor(sector.key)} active={active === sector.key}>
              {sector.title}
            </FilterPill>
          </li>
        ))}
      </ul>
    </nav>
  );
}

function FilterPill({
  href,
  active,
  children,
}: {
  href: string;
  active: boolean;
  children: ReactNode;
}) {
  return (
    <Link
      href={href}
      aria-current={active ? 'true' : undefined}
      className={cn(
        'inline-flex min-h-11 items-center rounded-full border px-4 text-sm font-medium transition-colors',
        active
          ? 'border-night bg-night text-white'
          : 'border-line bg-surface text-ink-soft hover:border-brand hover:text-brand',
      )}
    >
      {children}
    </Link>
  );
}

/** Étude de cas à la une : grande carte de la maquette desktop-05. */
export function FeaturedCase({
  entry,
  locale,
  sectorTitle,
  copy,
}: {
  entry: RealisationEntry;
  locale: Locale;
  sectorTitle: string;
  copy: RealisationsCopy;
}) {
  const href = entryPath(locale, 'realisations', entry.data.slug);
  const { featured, metaLabels } = copy;

  return (
    <article className="card-surface overflow-hidden">
      <div className="grid lg:grid-cols-[minmax(0,0.92fr)_minmax(0,1.08fr)]">
        <div className="relative aspect-[16/10] min-h-[240px] bg-bg-alt lg:aspect-auto">
          <Image
            src={entry.data.image}
            alt={entry.data.imageAlt}
            fill
            sizes="(min-width: 1024px) 46vw, 92vw"
            className="object-cover"
          />
          {entry.data.demo ? (
            <DemoBadge className="absolute left-4 top-4 bg-surface/95 backdrop-blur" />
          ) : null}
        </div>

        <div className="p-6 md:p-8">
          <div className="flex flex-wrap items-center gap-2">
            <span className="eyebrow">{featured.eyebrow}</span>
            <Badge tone="neutral">{sectorTitle}</Badge>
          </div>
          <h3 className="display-3 mt-4 text-ink">{entry.data.title}</h3>
          <p className="mt-3 text-sm leading-relaxed text-muted">{entry.data.summary}</p>

          <div className="mt-5 grid gap-4 sm:grid-cols-2">
            <div>
              <h4 className="text-[0.6875rem] font-semibold uppercase tracking-[0.12em] text-muted">
                {featured.contextTitle}
              </h4>
              <p className="mt-2 text-sm leading-relaxed text-ink-soft">
                {entry.data.context}
              </p>
            </div>
            <div>
              <h4 className="text-[0.6875rem] font-semibold uppercase tracking-[0.12em] text-muted">
                {featured.solutionTitle}
              </h4>
              <p className="mt-2 text-sm leading-relaxed text-ink-soft">
                {entry.data.approach}
              </p>
            </div>
          </div>

          {entry.data.results.length > 0 ? (
            <div className="mt-6">
              <div className="flex flex-wrap items-center gap-2">
                <h4 className="font-display text-base font-semibold text-ink">
                  {featured.resultsTitle}
                </h4>
                {entry.data.demo ? <DemoBadge /> : null}
              </div>
              <dl className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-4">
                {entry.data.results.slice(0, 4).map((result) => (
                  <div
                    key={result.label}
                    className="flex flex-col-reverse rounded-xl border border-line bg-bg-alt/70 p-3"
                  >
                    <dt className="mt-0.5 text-[0.6875rem] leading-snug text-muted">
                      {result.label}
                    </dt>
                    <dd className="font-display text-lg font-semibold text-brand">{result.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          ) : null}

          <ul className="mt-6 flex flex-wrap gap-x-6 gap-y-3 border-t border-line pt-5">
            <MetaItem icon="building-2" label={metaLabels.sector} value={sectorTitle} />
            <MetaItem icon="calendar-clock" label={metaLabels.duration} value={entry.data.duration} />
            <MetaItem icon="layers" label={metaLabels.team} value={entry.data.team} />
            <MetaItem
              icon="code-2"
              label={metaLabels.technologies}
              value={entry.data.technologies.slice(0, 3).join(' · ')}
            />
          </ul>

          <div className="mt-6">
            <Button asChild>
              <Link href={href}>
                {featured.cta}
                <ArrowUpRight className="size-4" aria-hidden="true" />
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </article>
  );
}

function MetaItem({ icon, label, value }: { icon: string; label: string; value: string }) {
  return (
    <li className="flex items-start gap-2">
      <Icon
        name={hasIcon(icon) ? icon : 'target'}
        className="mt-0.5 size-4 shrink-0 text-gold-ink"
      />
      <div>
        <span className="block text-[0.625rem] font-semibold uppercase tracking-[0.1em] text-muted">
          {label}
        </span>
        <span className="mt-0.5 block text-xs font-medium text-ink-soft">{value}</span>
      </div>
    </li>
  );
}

/** Récit d'une étude de cas : contexte, rôle, démarche, résultat. */
export function CaseStory({
  entry,
  copy,
}: {
  entry: RealisationEntry;
  copy: RealisationsCopy['detail'];
}) {
  const blocks = [
    { title: copy.contextTitle, body: entry.data.context },
    { title: copy.roleTitle, body: entry.data.role },
    { title: copy.approachTitle, body: entry.data.approach },
    { title: copy.resultTitle, body: entry.data.result },
  ];

  return (
    <div className="space-y-10">
      {blocks.map((block, index) => (
        <section key={block.title}>
          <h2 className="display-3 flex items-baseline gap-3 text-ink">
            <span className="font-display text-sm font-semibold text-gold-ink" aria-hidden="true">
              {String(index + 1).padStart(2, '0')}
            </span>
            {block.title}
          </h2>
          <p className="mt-3 max-w-2xl text-base leading-relaxed text-ink-soft">{block.body}</p>
        </section>
      ))}
    </div>
  );
}

/** Fiche latérale d'une étude de cas : secteur, durée, équipe, technologies. */
export function CaseAside({
  entry,
  sector,
  copy,
  cta,
}: {
  entry: RealisationEntry;
  sector: { title: string; href: string };
  copy: RealisationsCopy['detail'];
  cta: { label: string; href: string };
}) {
  return (
    <aside className="space-y-4 lg:sticky lg:top-28">
      <div className="card-surface p-6">
        <h2 className="text-base font-semibold text-ink">{copy.sectorTitle}</h2>
        <p className="mt-2 text-sm leading-relaxed text-muted">{copy.sectorIntro}</p>
        <Link
          href={sector.href}
          className="mt-4 inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-brand"
        >
          {sector.title}
          <ArrowRight className="size-4" aria-hidden="true" />
        </Link>
      </div>

      <div className="card-surface p-6">
        <h2 className="text-base font-semibold text-ink">{copy.techTitle}</h2>
        <p className="mt-2 text-sm leading-relaxed text-muted">{copy.techIntro}</p>
        <ul className="mt-4 flex flex-wrap gap-2">
          {entry.data.technologies.map((technology) => (
            <li key={technology}>
              <Badge tone="neutral">{technology}</Badge>
            </li>
          ))}
        </ul>
      </div>

      <div className="card-surface p-6">
        <Button asChild full>
          <Link href={cta.href}>
            {cta.label}
            <ArrowUpRight className="size-4" aria-hidden="true" />
          </Link>
        </Button>
      </div>
    </aside>
  );
}

/** Grille des études de cas, filtrée ou complète. */
export function CaseGrid({
  entries,
  locale,
  empty,
  emptyCta,
  emptyHref,
}: {
  entries: RealisationEntry[];
  locale: Locale;
  empty: string;
  emptyCta: string;
  emptyHref: string;
}) {
  if (entries.length === 0) {
    return (
      <div className="card-surface mt-10 p-8 text-center">
        <p className="text-sm text-muted">{empty}</p>
        <div className="mt-5 flex justify-center">
          <Button asChild variant="secondary">
            <Link href={emptyHref}>{emptyCta}</Link>
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="mt-10 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
      {entries.map((entry) => (
        <CaseCard key={entry.data.slug} entry={entry} locale={locale} />
      ))}
    </div>
  );
}

/** Bloc « autres études de cas » de la fiche étude de cas. */
export function RelatedCases({
  entries,
  locale,
  copy,
  allHref,
}: {
  entries: RealisationEntry[];
  locale: Locale;
  copy: RealisationsCopy['detail'];
  allHref: string;
}) {
  if (entries.length === 0) return null;

  return (
    <Section tone="alt">
      <Container>
        <SectionHeading title={copy.relatedTitle} intro={copy.relatedIntro} align="stack" />
        <div className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {entries.map((entry) => (
            <CaseCard key={entry.data.slug} entry={entry} locale={locale} />
          ))}
        </div>
        <div className="mt-8">
          <Link href={allHref} className="link-arrow text-sm">
            {copy.relatedAll}
            <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
        </div>
      </Container>
    </Section>
  );
}
