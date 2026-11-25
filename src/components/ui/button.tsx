import { Slot } from '@radix-ui/react-slot';
import { cva, type VariantProps } from 'class-variance-authority';
import * as React from 'react';
import { cn } from '@/lib/utils';

/**
 * Boutons — CDC §08 : primaire, secondaire et lien, avec états repos, hover,
 * focus, disabled et chargement. Hauteur minimale 48 px (cible tactile 44 px).
 */
const buttonVariants = cva(
  'inline-flex items-center justify-center gap-2 rounded-lg font-semibold transition-colors duration-150 disabled:pointer-events-none disabled:opacity-55 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring [&_svg]:size-[18px] [&_svg]:shrink-0',
  {
    variants: {
      variant: {
        primary:
          'bg-brand text-white hover:bg-brand-strong active:bg-brand-strong shadow-[0_10px_24px_-14px_rgb(43_46_168/0.9)]',
        secondary:
          'border border-line-strong bg-surface text-ink hover:border-brand hover:text-brand',
        ghost: 'text-ink hover:bg-brand-soft hover:text-brand',
        night: 'bg-white text-night hover:bg-gold-bright',
        outlineNight:
          'border border-white/35 text-white hover:border-gold hover:text-gold-bright',
        link: 'link-arrow h-auto min-h-0 gap-2 p-0 text-brand hover:text-brand-strong',
      },
      size: {
        sm: 'min-h-10 px-4 text-sm',
        md: 'min-h-12 px-5 text-[0.9375rem]',
        lg: 'min-h-[54px] px-7 text-base',
      },
      full: {
        true: 'w-full',
      },
    },
    defaultVariants: { variant: 'primary', size: 'md' },
  },
);

export type ButtonProps = React.ComponentProps<'button'> &
  VariantProps<typeof buttonVariants> & {
    asChild?: boolean;
    loading?: boolean;
  };

export function Button({
  className,
  variant,
  size,
  full,
  asChild = false,
  loading = false,
  disabled,
  children,
  ...props
}: ButtonProps) {
  const Component = asChild ? Slot : 'button';
  return (
    <Component
      className={cn(buttonVariants({ variant, size, full }), className)}
      disabled={asChild ? undefined : disabled || loading}
      aria-busy={loading || undefined}
      {...props}
    >
      {children}
    </Component>
  );
}

export { buttonVariants };
