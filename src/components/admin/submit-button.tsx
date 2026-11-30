'use client';

import { useFormStatus } from 'react-dom';

export function SubmitButton({
  label,
  pendingLabel,
  variant = 'primary',
}: {
  label: string;
  pendingLabel?: string;
  variant?: 'primary' | 'secondary';
}) {
  const { pending } = useFormStatus();

  return (
    <button
      type="submit"
      disabled={pending}
      className={
        variant === 'primary'
          ? 'inline-flex min-h-11 items-center justify-center rounded-full bg-night px-5 text-sm font-semibold text-white transition-opacity hover:opacity-90 disabled:opacity-60'
          : 'inline-flex min-h-11 items-center justify-center rounded-full border border-line px-5 text-sm font-semibold text-ink-soft transition-colors hover:border-brand hover:text-brand disabled:opacity-60'
      }
    >
      {pending ? (pendingLabel ?? 'Enregistrement…') : label}
    </button>
  );
}
