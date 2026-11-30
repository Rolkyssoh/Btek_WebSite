'use client';

import { useActionState } from 'react';
import { loginAction, type LoginState } from '@/app/admin/login/actions';
import { SubmitButton } from '@/components/admin/submit-button';

export function LoginForm() {
  const [state, formAction] = useActionState<LoginState, FormData>(loginAction, null);

  return (
    <div className="w-full max-w-sm rounded-2xl border border-line bg-surface p-8 shadow-sm">
      <p className="text-xs font-semibold uppercase tracking-[0.16em] text-muted">
        Espace de gestion
      </p>
      <h1 className="mt-2 font-display text-2xl font-semibold text-ink">Connexion</h1>
      <p className="mt-2 text-sm leading-relaxed text-muted">
        Accès réservé à l’équipe éditoriale. Les articles se gèrent en français et en anglais.
      </p>

      <form action={formAction} className="mt-6 space-y-4">
        {state?.error ? (
          <p role="alert" className="rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-800">
            {state.error}
          </p>
        ) : null}
        <label className="block text-sm font-medium text-ink" htmlFor="password">
          Mot de passe
          <input
            id="password"
            name="password"
            type="password"
            autoComplete="current-password"
            required
            className="mt-1 w-full rounded-lg border border-line bg-white px-3 py-2 text-sm text-ink outline-none focus:border-brand focus:ring-2 focus:ring-brand/20"
          />
        </label>
        <SubmitButton label="Se connecter" pendingLabel="Connexion…" />
      </form>
    </div>
  );
}
