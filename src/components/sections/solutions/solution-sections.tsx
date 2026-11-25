import Link from 'next/link';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import type { ContentEntry, Locale } from '@/content/schema';
import type { SolutionsCopy } from '@/content/pages/solutions';
import { Section, Container, SectionHeading } from '@/components/ui/section';
import { Button } from '@/components/ui/button';
import { Icon } from '@/components/ui/icon';
import { StatusBadge } from '@/components/ui/badge';
import { DemoBadge } from '@/components/ui/demo-badge';
import { CheckList } from '@/components/sections/cta-band';
import { SolutionCard } from '@/components/sections/cards';

type SolutionEntry = ContentEntry<'solutions'>;

/** Fonctionnalités et bénéfices d'une fiche solution (deux colonnes). */
export function SolutionOverview({
  entry,
  copy,
}: {
  entry: SolutionEntry;
  copy: SolutionsCopy['detail'];
}) {
  return (
    <Section>
      <Container>
        <div className="grid gap-5 lg:grid-cols-2">
          <div className="card-surface p-6 md:p-8">
            <div className="flex items-center gap-3">
              <span className="inline-flex size-10 items-center justify-center rounded-xl bg-brand-soft text-brand">
                <Icon name="check" className="size-5" />
              </span>
              <h2 className="display-3 text-ink">{copy.featuresTitle}</h2>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-muted">{copy.featuresIntro}</p>
            <CheckList items={entry.data.features} className="mt-6" />
          </div>

          <div className="card-surface p-6 md:p-8">
            <div className="flex items-center gap-3">
              <span className="inline-flex size-10 items-center justify-center rounded-xl bg-gold/12 text-gold-deep">
                <Icon name="trending-up" className="size-5" />
              </span>
              <h2 className="display-3 text-ink">{copy.benefitsTitle}</h2>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-muted">{copy.benefitsIntro}</p>
            <ul className="mt-6 space-y-3">
              {entry.data.benefits.map((benefit) => (
                <li
                  key={benefit}
                  className="flex items-start gap-2.5 text-sm leading-relaxed text-ink-soft"
                >
                  <span
                    className="mt-1.5 inline-block size-1.5 shrink-0 rotate-45 bg-gold"
                    aria-hidden="true"
                  />
                  {benefit}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Container>
    </Section>
  );
}

/**
 * Colonne latérale de la fiche solution : statut de maturité explicite
 * (CDC §05) et modalités de démonstration. Les contenus marqués `demo`
 * affichent le badge correspondant.
 */
export function SolutionMaturityAside({
  entry,
  copy,
  demoHref,
  locale,
}: {
  entry: SolutionEntry;
  copy: SolutionsCopy['detail'];
  demoHref: string;
  locale: Locale;
}) {
  const status = copy.status[entry.data.status];

  return (
    <aside className="space-y-4 lg:sticky lg:top-28" aria-labelledby="statut-produit">
      <div className="card-surface p-6">
        <div className="flex flex-wrap items-start justify-between gap-2">
          <h2 id="statut-produit" className="text-base font-semibold text-ink">
            {copy.maturityTitle}
          </h2>
          {entry.data.demo ? <DemoBadge /> : null}
        </div>
        <p className="mt-1 text-[0.6875rem] font-semibold uppercase tracking-[0.12em] text-muted">
          {copy.maturityEyebrow}
        </p>
        <div className="mt-4">
          <StatusBadge status={entry.data.status} locale={locale} />
        </div>
        <p className="mt-3 text-sm leading-relaxed text-ink-soft">{status.description}</p>
      </div>

      <div className="card-surface p-6">
        <h3 className="text-base font-semibold text-ink">{copy.demoTitle}</h3>
        <p className="mt-2 text-sm leading-relaxed text-muted">{status.demo}</p>
        <Button asChild full className="mt-5">
          <Link href={demoHref}>
            {entry.data.ctaLabel}
            <ArrowUpRight className="size-4" aria-hidden="true" />
          </Link>
        </Button>
      </div>
    </aside>
  );
}

/** Produits associés à la fiche courante. */
export function RelatedSolutions({
  entries,
  locale,
  copy,
  allHref,
}: {
  entries: SolutionEntry[];
  locale: Locale;
  copy: SolutionsCopy['detail'];
  allHref: string;
}) {
  if (entries.length === 0) return null;

  return (
    <Section>
      <Container>
        <SectionHeading title={copy.relatedTitle} intro={copy.relatedIntro} align="stack" />
        <div className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {entries.map((entry) => (
            <SolutionCard key={entry.data.slug} entry={entry} locale={locale} />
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
