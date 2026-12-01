import { cn } from '@/lib/utils';

/**
 * Monogramme « BT » : deux lettres géométriques (B en encre, T en or),
 * décliné en version claire et sombre, et en favicon (`app/icon.svg`).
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
  const gold = variant === 'mono-light' ? '#F0C173' : 'url(#bt-gold)';
  const ink = variant === 'mono-light' ? '#FFFFFF' : 'url(#bt-ink)';

  return (
    <svg
      viewBox="0 0 44 44"
      role={title ? 'img' : 'presentation'}
      aria-hidden={title ? undefined : true}
      aria-label={title}
      className={cn('h-9 w-9', className)}
    >
      <defs>
        <linearGradient id="bt-gold" x1="4" y1="2" x2="40" y2="42" gradientUnits="userSpaceOnUse">
          <stop stopColor="#E7B563" />
          <stop offset="0.55" stopColor="#D4A853" />
          <stop offset="1" stopColor="#B08D4F" />
        </linearGradient>
        <linearGradient id="bt-ink" x1="8" y1="4" x2="36" y2="40" gradientUnits="userSpaceOnUse">
          <stop stopColor="#2B2EA8" />
          <stop offset="1" stopColor="#17153F" />
        </linearGradient>
      </defs>

      {/* B : montant + deux bols */}
      <rect x="4.5" y="8.5" width="6" height="27" rx="3" fill={ink} />
      <path
        d="M10.2 8.5h7.1a6.6 6.6 0 0 1 0 13.2h-7.1z"
        fill={ink}
      />
      <path
        d="M10.2 21.7h8.1a6.9 6.9 0 0 1 0 13.8h-8.1z"
        fill={ink}
      />

      {/* T : barre horizontale + montant */}
      <rect x="22.5" y="8.5" width="17" height="6" rx="3" fill={gold} />
      <rect x="28.2" y="8.5" width="6" height="27" rx="3" fill={gold} />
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
              'font-display text-[1.2rem] font-semibold tracking-tight',
              variant === 'mono-light' ? 'text-white' : 'text-ink',
            )}
          >
            BANTU-TEK
          </span>
        </span>
      ) : null}
    </span>
  );
}
