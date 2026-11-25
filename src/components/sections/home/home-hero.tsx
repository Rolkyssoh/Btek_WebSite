import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight, ArrowRight } from 'lucide-react';
import type { Locale } from '@/content/schema';
import type { HomeCopy } from '@/content/pages/home';
import { Button } from '@/components/ui/button';
import { Icon, hasIcon } from '@/components/ui/icon';

/** Hero de l'accueil — reprise fidèle de la maquette 01. */
export function HomeHero({ locale, copy }: { locale: Locale; copy: HomeCopy }) {
  return (
    <section className="relative overflow-hidden">
      <div className="hero-glow absolute inset-0" aria-hidden="true" />
      <div className="container-page relative grid items-center gap-10 pb-14 pt-10 lg:grid-cols-[1.03fr_0.97fr] lg:gap-4 lg:pb-20 lg:pt-12">
        <div className="relative z-10 max-w-2xl">
          <span className="inline-flex items-center gap-2 rounded-full border border-line bg-surface/70 px-3.5 py-1.5 text-[0.6875rem] font-semibold uppercase tracking-[0.14em] text-muted backdrop-blur">
            <span className="size-1.5 rounded-full bg-gold" aria-hidden="true" />
            {copy.hero.eyebrow}
          </span>
          <h1 className="display-1 mt-6 text-ink">
            {copy.hero.title}{' '}
            <span className="accent-underline text-brand">{copy.hero.accent}</span>
          </h1>
          <p className="mt-6 font-display text-lg font-medium leading-snug text-ink md:text-xl">
            {copy.hero.promise}
          </p>
          <p className="lead rule-left mt-4 max-w-xl text-[0.9375rem] md:text-base">
            {copy.hero.lead}
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Button asChild size="lg">
              <Link href={`/${locale}${copy.hero.primary.href}`}>
                {copy.hero.primary.label}
                <ArrowUpRight className="size-4" aria-hidden="true" />
              </Link>
            </Button>
            <Button asChild variant="secondary" size="lg">
              <Link href={`/${locale}${copy.hero.secondary.href}`}>
                <span
                  className="inline-flex size-6 items-center justify-center rounded-full bg-brand-soft text-brand"
                  aria-hidden="true"
                >
                  <svg viewBox="0 0 12 12" className="size-2.5 fill-current">
                    <path d="M2 1.2v9.6L10.4 6z" />
                  </svg>
                </span>
                {copy.hero.secondary.label}
              </Link>
            </Button>
          </div>
        </div>

        <div className="relative z-0 mx-auto w-full max-w-[620px] lg:max-w-none">
          <div
            className="pointer-events-none absolute -inset-8 rounded-[40px] bg-brand/[0.06] blur-3xl"
            aria-hidden="true"
          />
          <Image
            src="/images/hero/africa-illustration.png"
            alt=""
            width={960}
            height={862}
            priority
            sizes="(min-width: 1024px) 47vw, 92vw"
            className="relative h-auto w-full select-none object-contain"
          />
        </div>
      </div>
    </section>
  );
}

/** Bandeau de valeur ajoutée — trois promesses sous le hero (maquette 01). */
export function ValueBand({ copy }: { copy: HomeCopy }) {
  return (
    <section className="relative border-y border-line bg-surface">
      <div className="container-page grid gap-8 py-12 lg:grid-cols-[0.85fr_2fr] lg:items-center lg:gap-14">
        <div>
          <span className="eyebrow">{copy.value.eyebrow}</span>
          <h2 className="display-3 mt-4 text-ink">
            {copy.value.title}{' '}
            <span className="text-brand">{copy.value.accent}</span>
          </h2>
        </div>
        <ul className="grid gap-4 sm:grid-cols-3">
          {copy.value.items.map((item) => (
            <li key={item.title} className="flex flex-col gap-3 rounded-xl p-1">
              <span className="inline-flex size-11 items-center justify-center rounded-xl bg-gold/12 text-gold-deep">
                <Icon name={hasIcon(item.icon) ? item.icon : 'target'} className="size-5" />
              </span>
              <div>
                <h3 className="text-[0.9375rem] font-semibold text-ink">{item.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-muted">{item.description}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/** Lien « tout voir » réutilisé par les sections de l'accueil. */
export function AllLink({ href, label }: { href: string; label: string }) {
  return (
    <Link href={href} className="link-arrow text-sm">
      {label}
      <ArrowRight className="size-4" aria-hidden="true" />
    </Link>
  );
}
