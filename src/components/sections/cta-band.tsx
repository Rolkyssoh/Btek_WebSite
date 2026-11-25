import Link from 'next/link';
import { ArrowUpRight, ArrowRight } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { DemoBadge } from '@/components/ui/demo-badge';
import { Icon, hasIcon } from '@/components/ui/icon';

/**
 * Bandeau d'appel à l'action final — présent sur toutes les maquettes.
 * Le CTA est répété sans surcharge (CDC §04).
 */
export function CtaBand({
  title,
  accent,
  body,
  ctaLabel,
  ctaHref,
  secondary,
  demo = false,
  className,
}: {
  title: string;
  accent?: string;
  body: string;
  ctaLabel: string;
  ctaHref: string;
  secondary?: { label: string; href: string };
  demo?: boolean;
  className?: string;
}) {
  return (
    <section className={cn('relative overflow-hidden', className)}>
      <div className="container-page pb-16">
        <div className="band-gradient night-pattern relative overflow-hidden rounded-3xl px-6 py-10 md:px-10 md:py-12 lg:px-14">
          <div className="relative flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-2xl">
              <h2 className="display-2 text-white">
                {title}
                {accent ? (
                  <>
                    {' '}
                    <span className="text-gold-bright">{accent}</span>
                  </>
                ) : null}
              </h2>
              <p className="mt-3 text-base leading-relaxed text-white/70">{body}</p>
              {demo ? <DemoBadge className="mt-4" /> : null}
            </div>
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
              <Button asChild variant="night" size="lg" className="whitespace-nowrap">
                <Link href={ctaHref}>
                  {ctaLabel}
                  <ArrowUpRight className="size-4" aria-hidden="true" />
                </Link>
              </Button>
              {secondary ? (
                <Button asChild variant="outlineNight" size="lg" className="whitespace-nowrap">
                  <Link href={secondary.href}>{secondary.label}</Link>
                </Button>
              ) : null}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/** Bandeau de chiffres clés (maquettes : « Un impact opérationnel mesurable »). */
export function StatsBand({
  eyebrow,
  title,
  accent,
  body,
  stats,
  demo = true,
}: {
  eyebrow?: string;
  title: string;
  accent?: string;
  body?: string;
  stats: { icon: string; value: string; label: string }[];
  demo?: boolean;
}) {
  return (
    <section className="band-night py-12">
      <div className="container-page grid gap-8 lg:grid-cols-[1fr_1.6fr] lg:items-center">
        <div>
          {eyebrow ? (
            <span className="eyebrow text-white/60 before:bg-gold">{eyebrow}</span>
          ) : null}
          <h2 className="display-2 mt-4 text-white">
            {title}
            {accent ? (
              <>
                {' '}
                <span className="text-gold-bright">{accent}</span>
              </>
            ) : null}
          </h2>
          {body ? <p className="mt-3 max-w-md text-sm leading-relaxed text-white/65">{body}</p> : null}
          {demo ? <DemoBadge className="mt-4 border-gold/50 text-gold-bright" /> : null}
        </div>
        <dl className="grid grid-cols-2 gap-3 md:grid-cols-4">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="rounded-2xl border border-white/12 bg-white/[0.06] p-4 backdrop-blur-sm"
            >
              <Icon
                name={(hasIcon(stat.icon) ? stat.icon : 'trending-up') as Parameters<typeof Icon>[0]['name']}
                className="size-5 text-gold"
              />
              <dd className="mt-3 font-display text-2xl font-semibold text-white">{stat.value}</dd>
              <dt className="mt-1 text-xs leading-snug text-white/60">{stat.label}</dt>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

/** Liste de puces à coche dorée (maquettes : bénéfices / fonctionnalités). */
export function CheckList({
  items,
  className,
  tone = 'light',
}: {
  items: string[];
  className?: string;
  tone?: 'light' | 'dark';
}) {
  return (
    <ul className={cn('space-y-2.5 text-sm', className)}>
      {items.map((item) => (
        <li key={item} className="flex items-start gap-2.5">
          <span
            className={cn(
              'mt-0.5 inline-flex size-4 shrink-0 items-center justify-center rounded-full',
              tone === 'dark' ? 'bg-gold/20 text-gold-bright' : 'bg-gold/15 text-gold-deep',
            )}
            aria-hidden="true"
          >
            <svg viewBox="0 0 10 10" className="size-2.5 fill-none stroke-current" strokeWidth="1.8">
              <path d="M1.6 5.2 4 7.6 8.4 2.4" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </span>
          <span className={tone === 'dark' ? 'text-white/75' : 'text-ink-soft'}>{item}</span>
        </li>
      ))}
    </ul>
  );
}

/** Étapes de méthode numérotées avec connecteur horizontal. */
export function ProcessSteps({
  steps,
  tone = 'light',
}: {
  steps: { title: string; description: string; icon: string }[];
  tone?: 'light' | 'dark';
}) {
  return (
    <ol className="grid gap-6 sm:grid-cols-2 lg:grid-cols-5">
      {steps.map((step, index) => (
        <li key={step.title} className="relative">
          {index < steps.length - 1 ? (
            <span
              className={cn(
                'absolute left-[calc(100%-4px)] top-6 hidden h-px w-[calc(100%-32px)] lg:block',
                tone === 'dark' ? 'bg-white/20' : 'bg-line',
              )}
              aria-hidden="true"
            />
          ) : null}
          <div className="flex items-center gap-3">
            <span
              className={cn(
                'inline-flex size-11 items-center justify-center rounded-xl',
                tone === 'dark'
                  ? 'border border-white/15 bg-white/[0.06] text-gold'
                  : 'border border-line bg-surface text-gold-deep shadow-sm',
              )}
            >
              <Icon
                name={(hasIcon(step.icon) ? step.icon : 'target') as Parameters<typeof Icon>[0]['name']}
                className="size-5"
              />
            </span>
            <span
              className={cn(
                'font-display text-sm font-semibold',
                tone === 'dark' ? 'text-gold-bright' : 'text-muted-2',
              )}
            >
              {String(index + 1).padStart(2, '0')}
            </span>
          </div>
          <h3
            className={cn(
              'mt-4 text-[0.9375rem] font-semibold',
              tone === 'dark' ? 'text-white' : 'text-ink',
            )}
          >
            {step.title}
          </h3>
          <p
            className={cn(
              'mt-1.5 text-xs leading-relaxed',
              tone === 'dark' ? 'text-white/60' : 'text-muted',
            )}
          >
            {step.description}
          </p>
        </li>
      ))}
    </ol>
  );
}
