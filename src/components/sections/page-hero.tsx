import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Icon, hasIcon, type IconName } from '@/components/ui/icon';
import { Button } from '@/components/ui/button';

/**
 * Hero des pages internes — repris des maquettes : surtitre or, grand titre
 * avec mot accentué souligné, chapô à filet, deux CTA, illustration « Afrique
 * connectée » en débord à droite.
 */
export function PageHero({
  eyebrow,
  title,
  accent,
  lead,
  primary,
  secondary,
  highlights,
  className,
  children,
}: {
  eyebrow: string;
  title: string;
  accent?: string;
  lead: string;
  primary?: { label: string; href: string };
  secondary?: { label: string; href: string };
  highlights?: { icon: string; label: string; description: string }[];
  className?: string;
  children?: React.ReactNode;
}) {
  return (
    <section className={cn('relative overflow-hidden bg-bg', className)}>
      <div className="hero-glow absolute inset-0" aria-hidden="true" />
      <div className="container-page relative grid items-center gap-10 pb-16 pt-10 md:pb-20 lg:grid-cols-[1.02fr_0.98fr] lg:gap-6 lg:pb-24 lg:pt-14">
        <div className="relative z-10 max-w-2xl">
          <span className="eyebrow">{eyebrow}</span>
          <h1 className="display-1 mt-5 text-ink">
            {title}
            {accent ? (
              <>
                {' '}
                <span className="accent-underline text-brand">{accent}</span>
              </>
            ) : null}
          </h1>
          <p className="lead rule-left mt-6 max-w-xl">{lead}</p>
          {primary || secondary ? (
            <div className="mt-8 flex flex-wrap items-center gap-3">
              {primary ? (
                <Button asChild size="lg">
                  <Link href={primary.href}>
                    {primary.label}
                    <ArrowUpRight className="size-4" aria-hidden="true" />
                  </Link>
                </Button>
              ) : null}
              {secondary ? (
                <Button asChild variant="secondary" size="lg">
                  <Link href={secondary.href}>
                    <span
                      className="inline-flex size-6 items-center justify-center rounded-full bg-brand-soft text-brand"
                      aria-hidden="true"
                    >
                      <svg viewBox="0 0 12 12" className="size-2.5 fill-current">
                        <path d="M2 1.2v9.6L10.4 6z" />
                      </svg>
                    </span>
                    {secondary.label}
                  </Link>
                </Button>
              ) : null}
            </div>
          ) : null}
          {children}
        </div>

        <div className="relative z-0 mx-auto w-full max-w-[640px] lg:max-w-none">
          <div className="pointer-events-none absolute -inset-6 rounded-[36px] bg-brand/5 blur-2xl" aria-hidden="true" />
          <Image
            src="/images/hero/africa-illustration.png"
            alt=""
            width={960}
            height={862}
            priority
            sizes="(min-width: 1024px) 48vw, 92vw"
            className="relative h-auto w-full select-none object-contain"
          />
        </div>
      </div>

      {highlights && highlights.length > 0 ? (
        <div className="container-page relative pb-14">
          <ul className="grid gap-px overflow-hidden rounded-2xl border border-line bg-line md:grid-cols-2 lg:grid-cols-4">
            {highlights.map((item) => (
              <li key={item.label} className="flex items-start gap-3 bg-surface p-5">
                <span className="inline-flex size-10 shrink-0 items-center justify-center rounded-xl bg-gold/12 text-gold-deep">
                  <Icon
                    name={(hasIcon(item.icon) ? item.icon : 'target') as IconName}
                    className="size-5"
                  />
                </span>
                <span>
                  <span className="block text-sm font-semibold text-ink">{item.label}</span>
                  <span className="mt-0.5 block text-xs leading-relaxed text-muted">
                    {item.description}
                  </span>
                </span>
              </li>
            ))}
          </ul>
        </div>
      ) : null}
    </section>
  );
}
