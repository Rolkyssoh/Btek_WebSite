'use client';

import { usePathname } from 'next/navigation';
import { useTranslations } from 'next-intl';
import { switchLocalePath, type AlternateMap } from '@/lib/alternates';
import { cn } from '@/lib/utils';

/**
 * Sélecteur FR/EN en pastille segmentée. Le lien pointe vers la page équivalente
 * grâce à la carte de correspondance des routes (slugs traduits compris).
 */
export function LocaleSwitcher({
  alternates,
  className,
}: {
  alternates: AlternateMap;
  className?: string;
}) {
  const pathname = usePathname() ?? '/fr';
  const t = useTranslations('locale');
  const current: 'fr' | 'en' = pathname.startsWith('/en') ? 'en' : 'fr';
  const other: 'fr' | 'en' = current === 'fr' ? 'en' : 'fr';
  const target = switchLocalePath(pathname, alternates);

  return (
    <div
      className={cn(
        'inline-flex items-center rounded-full border border-line bg-surface p-0.5 text-xs font-semibold',
        className,
      )}
      role="group"
      aria-label={t('label')}
    >
      <span
        className="rounded-full bg-night px-2.5 py-1.5 uppercase tracking-wide text-white"
        aria-current="true"
      >
        {current.toUpperCase()}
      </span>
      <a
        href={target}
        hrefLang={other}
        className="rounded-full px-2.5 py-1.5 uppercase tracking-wide text-muted transition-colors hover:text-ink"
        title={t('switch')}
      >
        {other.toUpperCase()}
        <span className="sr-only">{` — ${t(other)}`}</span>
      </a>
    </div>
  );
}
