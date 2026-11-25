import { cva } from 'class-variance-authority';
import * as React from 'react';
import type { Locale } from '@/content/schema';
import { cn } from '@/lib/utils';

type BadgeTone = 'neutral' | 'brand' | 'gold' | 'success' | 'warning' | 'night';

const toneClasses: Record<BadgeTone, string> = {
  neutral: 'bg-brand-soft text-brand-strong border-transparent',
  brand: 'bg-brand text-white border-transparent',
  gold: 'bg-gold/15 text-gold-deep border-gold/40',
  success: 'bg-emerald/12 text-success border-emerald/30',
  warning: 'bg-terracotta/12 text-terracotta-deep border-terracotta/30',
  night: 'bg-white/10 text-white border-white/25',
};

export function Badge({
  tone = 'neutral',
  className,
  children,
}: {
  tone?: BadgeTone;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-[0.6875rem] font-semibold uppercase tracking-[0.12em]',
        toneClasses[tone],
        className,
      )}
    >
      {children}
    </span>
  );
}

const statusLabels: Record<Locale, Record<string, string>> = {
  fr: {
    disponible: 'Disponible',
    beta: 'Bêta',
    developpement: 'En développement',
    prototype: 'Prototype',
  },
  en: {
    disponible: 'Available',
    beta: 'Beta',
    developpement: 'In development',
    prototype: 'Prototype',
  },
};

const statusTones: Record<string, BadgeTone> = {
  disponible: 'success',
  beta: 'gold',
  developpement: 'warning',
  prototype: 'warning',
};

/** Pastille de statut produit (CDC §05 Solutions : « état de maturité explicite »). */
export function StatusBadge({
  status,
  locale = 'fr',
  className,
}: {
  status: string;
  locale?: Locale;
  className?: string;
}) {
  return (
    <Badge tone={statusTones[status] ?? 'neutral'} className={className}>
      <span className="size-1.5 rounded-full bg-current" aria-hidden="true" />
      {statusLabels[locale][status] ?? status}
    </Badge>
  );
}

// `cva` reste importé pour les composants de formulaire qui réutilisent les
// variantes de bouton ; ce module n'expose que Badge et StatusBadge.
void cva;
