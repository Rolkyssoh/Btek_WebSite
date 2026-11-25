import * as React from 'react';
import { cn } from '@/lib/utils';

/** Bandeau de contenu : rythme vertical commun à toutes les pages. */
export function Section({
  className,
  tone = 'default',
  as: Component = 'section',
  children,
  ...props
}: React.ComponentProps<'section'> & {
  tone?: 'default' | 'alt' | 'night' | 'gradient';
  as?: React.ElementType;
}) {
  return (
    <Component
      className={cn(
        'section',
        tone === 'alt' && 'bg-bg-alt',
        tone === 'night' && 'band-night',
        tone === 'gradient' && 'band-gradient',
        className,
      )}
      {...props}
    >
      {children}
    </Component>
  );
}

export function Container({
  className,
  children,
  ...props
}: React.ComponentProps<'div'>) {
  return (
    <div className={cn('container-page', className)} {...props}>
      {children}
    </div>
  );
}

/**
 * En-tête de section des maquettes : surtitre or, titre avec mot accentué,
 * chapô aligné à droite sur desktop.
 */
export function SectionHeading({
  eyebrow,
  title,
  accent,
  intro,
  align = 'split',
  tone = 'light',
  className,
  id,
}: {
  eyebrow?: string;
  title: React.ReactNode;
  accent?: React.ReactNode;
  intro?: React.ReactNode;
  align?: 'split' | 'center' | 'stack';
  tone?: 'light' | 'dark';
  className?: string;
  id?: string;
}) {
  const heading = (
    <h2 id={id} className={cn('display-2', tone === 'dark' && 'text-white')}>
      {title}
      {accent ? (
        <>
          {' '}
          <span className={tone === 'dark' ? 'text-gold-bright' : 'accent-word'}>
            {accent}
          </span>
        </>
      ) : null}
    </h2>
  );

  if (align === 'center') {
    return (
      <div className={cn('mx-auto max-w-3xl text-center', className)}>
        {eyebrow ? <Eyebrow tone={tone}>{eyebrow}</Eyebrow> : null}
        <div className="mt-4">{heading}</div>
        {intro ? (
          <p className={cn('lead mx-auto mt-5 max-w-2xl', tone === 'dark' && 'text-white/75')}>
            {intro}
          </p>
        ) : null}
      </div>
    );
  }

  if (align === 'stack') {
    return (
      <div className={cn('max-w-3xl', className)}>
        {eyebrow ? <Eyebrow tone={tone}>{eyebrow}</Eyebrow> : null}
        <div className="mt-4">{heading}</div>
        {intro ? (
          <p className={cn('lead mt-5', tone === 'dark' && 'text-white/75')}>{intro}</p>
        ) : null}
      </div>
    );
  }

  return (
    <div
      className={cn(
        'grid items-end gap-6 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] lg:gap-16',
        className,
      )}
    >
      <div>
        {eyebrow ? <Eyebrow tone={tone}>{eyebrow}</Eyebrow> : null}
        <div className="mt-4">{heading}</div>
      </div>
      {intro ? (
        <div className={cn('lg:pb-2', tone === 'dark' && 'text-white/75')}>
          <p className={cn('lead border-l-2 border-gold pl-5', tone === 'dark' && 'text-white/75')}>
            {intro}
          </p>
        </div>
      ) : null}
    </div>
  );
}

export function Eyebrow({
  children,
  tone = 'light',
  className,
}: {
  children: React.ReactNode;
  tone?: 'light' | 'dark';
  className?: string;
}) {
  return (
    <span
      className={cn('eyebrow', tone === 'dark' && 'text-white/70', className)}
    >
      {children}
    </span>
  );
}
