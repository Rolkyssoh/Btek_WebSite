import { cn } from '@/lib/utils';

/**
 * Monogramme « AF » du CDC §07 : silhouette géométrique stylisée, déclinée
 * en version claire et sombre, et en favicon (`app/icon.svg`).
 */
export function LogoMark({
  className,
  variant = 'default',
  title,
}: {
  className?: string;
  variant?: 'default' | 'mono-light';
  title?: string;
}) {
  const goldStart = variant === 'mono-light' ? '#F0C173' : 'url(#af-gold)';
  const ink = variant === 'mono-light' ? '#FFFFFF' : 'url(#af-ink)';

  return (
    <svg
      viewBox="0 0 44 44"
      role={title ? 'img' : 'presentation'}
      aria-hidden={title ? undefined : true}
      aria-label={title}
      className={cn('h-9 w-9', className)}
    >
      <defs>
        <linearGradient id="af-gold" x1="4" y1="2" x2="40" y2="42" gradientUnits="userSpaceOnUse">
          <stop stopColor="#E7B563" />
          <stop offset="0.55" stopColor="#D4A853" />
          <stop offset="1" stopColor="#B08D4F" />
        </linearGradient>
        <linearGradient id="af-ink" x1="8" y1="4" x2="36" y2="40" gradientUnits="userSpaceOnUse">
          <stop stopColor="#2B2EA8" />
          <stop offset="1" stopColor="#17153F" />
        </linearGradient>
      </defs>
      {/* A stylisé */}
      <path
        d="M4.6 38.2 17.4 8.4c1.2-2.7 3.6-4.2 6.2-3.6 1.9.4 3.4 1.8 4.3 3.6l12.1 29.8h-8.3l-9.6-24.3c-.2-.5-.9-.5-1.1 0L11.6 38.2z"
        fill={ink}
      />
      {/* F stylisé */}
      <path
        d="M24.9 21.2h11.6v6.3H24.9z"
        fill={goldStart}
      />
      <path d="M24.9 31.9h8.4v6.3h-8.4z" fill={goldStart} opacity="0.85" />
      {/* Trait diagonal d'accent */}
      <path
        d="M6.2 38.2h7.6L22 22.4h-7.6z"
        fill={goldStart}
        opacity="0.18"
      />
    </svg>
  );
}

export function Logo({
  className,
  compact = false,
  variant = 'default',
}: {
  className?: string;
  compact?: boolean;
  variant?: 'default' | 'mono-light';
}) {
  return (
    <span className={cn('inline-flex items-center gap-2.5', className)}>
      <LogoMark variant={variant} className="h-9 w-9" />
      {!compact ? (
        <span className="flex flex-col leading-none">
          <span
            className={cn(
              'font-display text-[1.35rem] font-semibold tracking-tight',
              variant === 'mono-light' ? 'text-white' : 'text-ink',
            )}
          >
            Af-consulting
          </span>
        </span>
      ) : null}
    </span>
  );
}
