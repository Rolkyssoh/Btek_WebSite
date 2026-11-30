import type { Metadata } from 'next';
import Link from 'next/link';
import '@/app/globals.css';
import { isAdmin } from '@/lib/admin/auth';
import { logoutAction } from './login/actions';

export const metadata: Metadata = {
  title: 'Gestion des articles — Af-consulting',
  robots: { index: false, follow: false },
};

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  const authed = await isAdmin();

  return (
    <html lang="fr">
      <body className="min-h-screen bg-[#f6f4ef] text-ink antialiased">
        {authed ? (
          <header className="border-b border-line bg-surface">
            <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-3">
              <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
                <Link href="/admin/articles" className="font-display text-sm font-semibold text-ink">
                  Af-consulting · Gestion
                </Link>
                <nav aria-label="Navigation de gestion" className="flex items-center gap-4 text-sm">
                  <Link href="/admin/articles" className="text-ink-soft hover:text-brand">
                    Articles
                  </Link>
                  <Link href="/fr/blog" className="text-ink-soft hover:text-brand">
                    Voir le blog
                  </Link>
                  <Link href="/fr" className="text-ink-soft hover:text-brand">
                    Voir le site
                  </Link>
                </nav>
              </div>
              <form action={logoutAction}>
                <button
                  type="submit"
                  className="rounded-full border border-line px-3 py-1.5 text-xs font-medium text-ink-soft transition-colors hover:border-brand hover:text-brand"
                >
                  Déconnexion
                </button>
              </form>
            </div>
          </header>
        ) : null}

        <main className={authed ? 'mx-auto max-w-6xl px-4 py-8' : ''}>{children}</main>
      </body>
    </html>
  );
}
