import { useTranslations } from 'next-intl';
import { cn } from '@/lib/utils';

const demoEnabled = process.env.NEXT_PUBLIC_DEMO_CONTENT !== '0';

/**
 * Badge « contenu de démonstration » — CDC §18 / AC-11 : les chiffres et
 * références issus des maquettes sont fictifs tant qu'ils n'ont pas été
 * remplacés par le maître d'ouvrage.
 */
export function DemoBadge({ className, label }: { className?: string; label?: string }) {
  const t = useTranslations('demo');
  if (!demoEnabled) return null;

  return (
    <span
      className={cn(
        'inline-flex items-center gap-1 rounded-full border border-gold/40 bg-gold/12 px-2 py-0.5 text-[0.625rem] font-semibold uppercase tracking-[0.1em] text-gold-deep',
        className,
      )}
      title={t('badgeTitle')}
    >
      {label ?? t('badge')}
    </span>
  );
}

export function demoContentEnabled(): boolean {
  return demoEnabled;
}

/** Mention discrète de bas de page (footer) tant que les contenus sont fictifs. */
export function DemoNotice({ className }: { className?: string }) {
  const t = useTranslations('footer');
  if (!demoEnabled) return null;
  return (
    <p className={cn('text-xs leading-relaxed text-white/55', className)}>{t('demoNotice')}</p>
  );
}
