import Link from 'next/link';
import { hasLocale } from 'next-intl';
import { getLocale, getTranslations } from 'next-intl/server';
import { ArrowLeft, ArrowUpRight } from 'lucide-react';
import { routing } from '@/i18n/routing';
import type { Locale } from '@/content/schema';
import { href, pagePaths } from '@/lib/page-paths';
import { Button } from '@/components/ui/button';
import { Section, Container } from '@/components/ui/section';

/**
 * 404 localisée (CDC §14 : « pages 404 localisées avec retour accueil »).
 *
 * `not-found.tsx` ne reçoit pas `params` : la langue est lue depuis le contexte
 * de requête posé par le middleware next-intl (`getLocale`), avec repli sur la
 * langue par défaut. Les liens sont construits à partir de `pagePaths` pour
 * rester valides dans les deux langues.
 */
export default async function NotFound() {
  const t = await getTranslations('notFound');
  const requested = await getLocale().catch(() => routing.defaultLocale);
  const locale = (hasLocale(routing.locales, requested)
    ? requested
    : routing.defaultLocale) as Locale;

  return (
    <Section className="relative overflow-hidden">
      <div className="hero-glow absolute inset-0" aria-hidden="true" />
      <Container className="relative">
        <div className="mx-auto max-w-2xl py-14 text-center md:py-20">
          <p
            className="font-display text-[clamp(4.5rem,16vw,9rem)] font-bold leading-none tracking-tight text-brand/15"
            aria-hidden="true"
          >
            404
          </p>
          <span className="eyebrow mt-2">{t('eyebrow')}</span>
          <h1 className="display-1 mt-4 text-ink">{t('title')}</h1>
          <p className="lead mx-auto mt-5 max-w-xl">{t('body')}</p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <Button asChild size="lg">
              <Link href={href(locale, pagePaths.home)}>
                <ArrowLeft className="size-4" aria-hidden="true" />
                {t('cta')}
              </Link>
            </Button>
            <Button asChild variant="secondary" size="lg">
              <Link href={href(locale, pagePaths.contact)}>
                {t('secondary')}
                <ArrowUpRight className="size-4" aria-hidden="true" />
              </Link>
            </Button>
          </div>
        </div>
      </Container>
    </Section>
  );
}
