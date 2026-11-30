import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import { createHmac, timingSafeEqual } from 'node:crypto';

/**
 * Authentification minimale de l'espace de gestion.
 *
 * Un seul compte administrateur est défini par `ADMIN_PASSWORD` ; la session
 * est un cookie signé (HMAC) valable 8 heures. Ce mécanisme suffit à protéger
 * l'outil interne de cette démonstration ; pour une mise en production à
 * plusieurs éditeurs, remplacer par un fournisseur d'identité (Auth.js, OIDC).
 */

export const ADMIN_COOKIE = 'af_admin_session';
const SESSION_MAX_AGE = 60 * 60 * 8;

function sessionSecret(): string | null {
  return process.env.ADMIN_SESSION_SECRET ?? process.env.ADMIN_PASSWORD ?? null;
}

export function adminConfigured(): boolean {
  return Boolean(process.env.ADMIN_PASSWORD) && sessionSecret() !== null;
}

function sign(expiresAt: number): string | null {
  const secret = sessionSecret();
  if (!secret) return null;
  return createHmac('sha256', secret).update(`admin:${expiresAt}`).digest('hex');
}

export function verifyPassword(candidate: string): boolean {
  const expected = process.env.ADMIN_PASSWORD;
  if (!expected) return false;
  const provided = Buffer.from(candidate);
  const reference = Buffer.from(expected);
  if (provided.length !== reference.length) return false;
  return timingSafeEqual(provided, reference);
}

export async function createAdminSession(): Promise<void> {
  const expiresAt = Math.floor(Date.now() / 1000) + SESSION_MAX_AGE;
  const signature = sign(expiresAt);
  if (!signature) return;

  const store = await cookies();
  store.set(ADMIN_COOKIE, `${expiresAt}.${signature}`, {
    httpOnly: true,
    sameSite: 'lax',
    path: '/admin',
    maxAge: SESSION_MAX_AGE,
    secure: process.env.ADMIN_COOKIE_SECURE === '1',
  });
}

export async function destroyAdminSession(): Promise<void> {
  const store = await cookies();
  store.delete({ name: ADMIN_COOKIE, path: '/admin' });
}

export async function isAdmin(): Promise<boolean> {
  const store = await cookies();
  const raw = store.get(ADMIN_COOKIE)?.value;
  if (!raw) return false;

  const [expiresRaw, signature] = raw.split('.');
  const expiresAt = Number(expiresRaw);
  if (!Number.isFinite(expiresAt) || expiresAt < Math.floor(Date.now() / 1000)) return false;

  const expected = sign(expiresAt);
  if (!expected || !signature) return false;
  const provided = Buffer.from(signature);
  const reference = Buffer.from(expected);
  return provided.length === reference.length && timingSafeEqual(provided, reference);
}

export async function requireAdmin(): Promise<void> {
  if (!(await isAdmin())) redirect('/admin/login');
}
