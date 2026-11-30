'use server';

import { redirect } from 'next/navigation';
import {
  adminConfigured,
  createAdminSession,
  destroyAdminSession,
  verifyPassword,
} from '@/lib/admin/auth';

export type LoginState = { error?: string } | null;

export async function loginAction(
  _previous: LoginState,
  formData: FormData,
): Promise<LoginState> {
  if (!adminConfigured()) {
    return {
      error:
        'Espace non configuré : renseigner ADMIN_PASSWORD (et éventuellement ADMIN_SESSION_SECRET) puis redémarrer le serveur.',
    };
  }

  const password = String(formData.get('password') ?? '');
  if (!verifyPassword(password)) {
    return { error: 'Mot de passe incorrect.' };
  }

  await createAdminSession();
  redirect('/admin/articles');
}

export async function logoutAction(): Promise<void> {
  await destroyAdminSession();
  redirect('/admin/login');
}
