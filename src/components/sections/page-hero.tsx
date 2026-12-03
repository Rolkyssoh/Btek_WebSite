import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Icon, hasIcon, type IconName } from '@/components/ui/icon';
import { Button } from '@/components/ui/button';

/**
 * Hero des pages internes — surtitre or, grand titre avec mot accentué souligné,
 * chapô à filet, deux CTA, fond clair/sombre fourni par le client.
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
    <section className={cn('relative overflow-hidden', className)}>
      <div className="hero-bg relative overflow-hidden">
        <div className="hero-bg-veil absolute inset-0" aria-hidden="true" />
        <div className="container-page relative pb-16 pt-10 md:pb-20 lg:min-h-[560px] lg:pb-24 lg:pt-14">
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
                    <Link href={secondary.href}>{secondary.label}</Link>
                  </Button>
                ) : null}
              </div>
            ) : null}
            {children}
          </div>
        </div>
      </div>

      {highlights && highlights.length > 0 ? (
        <div className="relative border-t border-line bg-bg py-8">
          <div className="container-page">
            <ul
              className={cn(
                'grid gap-px overflow-hidden rounded-2xl border border-line bg-line md:grid-cols-2',
                highlights.length === 3 ? 'lg:grid-cols-3' : 'lg:grid-cols-4',
              )}
            >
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
        </div>
      ) : null}
    </section>
  );
}
