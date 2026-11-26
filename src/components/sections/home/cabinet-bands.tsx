import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import type { Locale } from '@/content/schema';
import type { HomeCopy } from '@/content/pages/home';
import { Section, Container, SectionHeading } from '@/components/ui/section';
import { Icon, hasIcon, type IconName } from '@/components/ui/icon';
import { Button } from '@/components/ui/button';
import { href as localizedHref, pagePaths } from '@/lib/page-paths';

function iconName(name: string): IconName {
  return hasIcon(name) ? name : 'target';
}

/**
 * Bandeau « de l'identification du problème à la mise en production » :
 * quatre jalons, livrables explicites, une seule équipe responsable.
 * C'est le bloc qui porte la promesse de bout en bout du positionnement.
 */
export function JourneyBand({
  copy,
  locale,
}: {
  copy: HomeCopy;
  locale: Locale;
}) {
  return (
    <Section tone="alt">
      <Container>
        <SectionHeading
          eyebrow={copy.journey.eyebrow}
          title={copy.journey.title}
          accent={copy.journey.accent}
          intro={copy.journey.intro}
        />
        <ol className="mt-10 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {copy.journey.steps.map((step, index) => (
            <li key={step.phase} className="card-surface relative flex flex-col p-5">
              {index < copy.journey.steps.length - 1 ? (
                <span
                  className="absolute -right-2 top-9 hidden h-px w-4 bg-line-strong xl:block"
                  aria-hidden="true"
                />
              ) : null}
              <div className="flex items-center justify-between gap-3">
                <span className="inline-flex size-11 items-center justify-center rounded-xl bg-night text-gold">
                  <Icon name={iconName(step.icon)} className="size-5" />
                </span>
                <span className="font-display text-sm font-semibold text-gold-ink">
                  {step.phase}
                </span>
              </div>
              <h3 className="mt-4 text-base font-semibold text-ink">{step.title}</h3>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">{step.description}</p>
              <p className="mt-4 border-t border-line pt-3 text-[0.6875rem] leading-relaxed text-muted">
                <span className="font-semibold uppercase tracking-[0.1em] text-ink-soft">
                  Livrables
                </span>
                <span className="mt-1 block">{step.deliverables}</span>
              </p>
            </li>
          ))}
        </ol>
        <div className="mt-8 flex flex-wrap items-center gap-4">
          <Button asChild variant="secondary">
            <Link href={`/${locale}${copy.journey.ctaHref}`}>
              {copy.journey.cta}
              <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          </Button>
        </div>
      </Container>
    </Section>
  );
}

/** Bandeau des engagements vérifiables (confiance). */
export function EngagementsBand({ copy }: { copy: HomeCopy }) {
  return (
    <Section>
      <Container>
        <SectionHeading
          eyebrow={copy.engagements.eyebrow}
          title={copy.engagements.title}
          accent={copy.engagements.accent}
          intro={copy.engagements.intro}
        />
        <ul className="mt-10 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {copy.engagements.items.map((item) => (
            <li key={item.title} className="card-surface flex items-start gap-4 p-5">
              <span className="inline-flex size-10 shrink-0 items-center justify-center rounded-xl bg-brand-soft text-brand">
                <Icon name={iconName(item.icon)} className="size-5" />
              </span>
              <div>
                <h3 className="text-[0.9375rem] font-semibold text-ink">{item.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-muted">{item.description}</p>
              </div>
            </li>
          ))}
          <li className="flex items-start gap-3 rounded-xl border border-dashed border-line-strong/60 p-5">
            <span className="mt-0.5 inline-flex size-8 shrink-0 items-center justify-center rounded-full bg-gold/15 text-gold-ink">
              <Icon name="shield-check" className="size-4" />
            </span>
            <p className="text-xs leading-relaxed text-muted">{copy.engagements.note}</p>
          </li>
        </ul>
      </Container>
    </Section>
  );
}

/** Bandeau « Ancrés en Afrique, tournés vers le monde » (récit, pas décoration). */
export function AfricaBand({ copy, locale }: { copy: HomeCopy; locale: Locale }) {
  return (
    <section className="band-night relative overflow-hidden py-16 md:py-20">
      <div className="pattern-africa absolute inset-0 opacity-25" aria-hidden="true" />
      <div className="container-page relative grid gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
        <div>
          <span className="eyebrow text-white/70 before:bg-gold">{copy.africa.eyebrow}</span>
          <h2 className="display-2 mt-4 text-white">
            {copy.africa.title}{' '}
            <span className="text-gold-bright">{copy.africa.accent}</span>
          </h2>
          <div className="mt-5 space-y-4 text-sm leading-relaxed text-white/75 md:text-[0.9375rem]">
            {copy.africa.paragraphs.map((paragraph) => (
              <p key={paragraph.slice(0, 40)} className="rule-left border-gold/70">
                {paragraph}
              </p>
            ))}
          </div>
          <div className="mt-7">
            <Button asChild variant="outlineNight">
              <Link href={localizedHref(locale, pagePaths.apropos)}>
                {copy.africa.cta}
                <ArrowRight className="size-4" aria-hidden="true" />
              </Link>
            </Button>
          </div>
        </div>
        <ul className="grid gap-3 self-center">
          {copy.africa.axes.map((axis) => (
            <li
              key={axis.title}
              className="rounded-xl border border-white/15 bg-white/[0.05] p-5 backdrop-blur-sm"
            >
              <h3 className="font-display text-base font-semibold text-white">{axis.title}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-white/70">{axis.description}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/** Bandeau « point de vue et innovation » : positions, laboratoire, produits. */
export function PovBand({ copy, locale }: { copy: HomeCopy; locale: Locale }) {
  return (
    <Section>
      <Container>
        <SectionHeading
          eyebrow={copy.pov.eyebrow}
          title={copy.pov.title}
          accent={copy.pov.accent}
          intro={copy.pov.intro}
        />
        <ul className="mt-10 grid gap-4 md:grid-cols-3">
          {copy.pov.items.map((item) => (
            <li key={item.title} className="card-surface card-interactive flex flex-col p-6">
              <span className="inline-flex size-11 items-center justify-center rounded-xl bg-gold/12 text-gold-ink">
                <Icon name={iconName(item.icon)} className="size-5" />
              </span>
              <h3 className="mt-4 font-display text-lg font-semibold text-ink">{item.title}</h3>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">{item.description}</p>
              <Link href={`/${locale}${item.href}`} className="link-arrow mt-5 text-sm">
                {item.linkLabel}
                <ArrowRight className="size-4" aria-hidden="true" />
              </Link>
            </li>
          ))}
        </ul>
      </Container>
    </Section>
  );
}

/** Bandeau de renfort d'ingénierie : rend l'offre de profils identifiable
 *  depuis l'accueil, sans ajouter d'item de navigation. */
export function StaffingTeaser({ copy, locale }: { copy: HomeCopy; locale: Locale }) {
  return (
    <section className="border-y border-line bg-surface">
      <div className="container-page grid gap-8 py-12 lg:grid-cols-[1.1fr_0.9fr] lg:items-center lg:gap-16">
        <div>
          <span className="eyebrow">{copy.staffing.eyebrow}</span>
          <h2 className="display-3 mt-4 text-ink">
            {copy.staffing.title}{' '}
            <span className="text-brand">{copy.staffing.accent}</span>
          </h2>
          <p className="mt-3 max-w-xl text-sm leading-relaxed text-muted md:text-[0.9375rem]">
            {copy.staffing.body}
          </p>
          <div className="mt-6">
            <Button asChild variant="secondary">
              <Link href={`/${locale}${copy.staffing.cta.href}`}>
                {copy.staffing.cta.label}
                <ArrowRight className="size-4" aria-hidden="true" />
              </Link>
            </Button>
          </div>
        </div>
        <ul className="space-y-3">
          {copy.staffing.points.map((point) => (
            <li key={point} className="flex items-start gap-3 text-sm leading-relaxed text-ink-soft">
              <span
                className="mt-0.5 inline-flex size-5 shrink-0 items-center justify-center rounded-full bg-gold/15 text-gold-ink"
                aria-hidden="true"
              >
                <svg viewBox="0 0 10 10" className="size-3 fill-none stroke-current" strokeWidth="2">
                  <path d="M1.6 5.2 4 7.6 8.4 2.4" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </span>
              {point}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/** Rangée de réassurance sous les appels à l'action du hero. */
export function HeroCredentials({ items }: { items: string[] }) {
  return (
    <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-2">
      {items.map((item) => (
        <li key={item} className="flex items-center gap-2 text-xs font-medium text-muted">
          <span
            className="inline-flex size-4 items-center justify-center rounded-full bg-gold/15 text-gold-ink"
            aria-hidden="true"
          >
            <svg viewBox="0 0 10 10" className="size-2.5 fill-none stroke-current" strokeWidth="2">
              <path d="M1.6 5.2 4 7.6 8.4 2.4" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </span>
          {item}
        </li>
      ))}
    </ul>
  );
}
