import Link from 'next/link';
import { requireAdmin } from '@/lib/admin/auth';
import { categoryLabel, listArticlePairs } from '@/lib/admin/articles';
import type { ArticlePair } from '@/lib/admin/articles';
import { DeleteArticleButton } from '@/components/admin/delete-article-button';

export const dynamic = 'force-dynamic';

function pairTitle(pair: ArticlePair): string {
  return (
    (typeof pair.fr?.data.title === 'string' && pair.fr.data.title) ||
    (typeof pair.en?.data.title === 'string' && pair.en.data.title) ||
    pair.key
  );
}

function pairDate(pair: ArticlePair): string {
  const raw = pair.fr?.data.date ?? pair.en?.data.date;
  return typeof raw === 'string' ? raw : '';
}

function pairCategory(pair: ArticlePair): string {
  const raw = pair.fr?.data.categoryKey ?? pair.en?.data.categoryKey;
  return typeof raw === 'string' ? categoryLabel(raw, 'fr') : '';
}

type Status = { label: string; className: string };

function pairStatus(pair: ArticlePair): Status {
  if (!pair.fr || !pair.en) {
    return { label: 'Incomplet', className: 'bg-amber-100 text-amber-900' };
  }
  if (pair.fr.data.draft === true || pair.en.data.draft === true) {
    return { label: 'Brouillon', className: 'bg-slate-200 text-slate-800' };
  }
  return { label: 'Publié', className: 'bg-emerald-100 text-emerald-900' };
}

export default async function AdminArticlesPage({
  searchParams,
}: {
  searchParams: Promise<{ deleted?: string }>;
}) {
  await requireAdmin();
  const { deleted } = await searchParams;
  const pairs = await listArticlePairs();
  const published = pairs.filter((pair) => pairStatus(pair).label === 'Publié').length;
  const drafts = pairs.filter((pair) => pairStatus(pair).label === 'Brouillon').length;

  return (
    <div>
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-muted">Blog</p>
          <h1 className="mt-1 font-display text-2xl font-semibold text-ink">Articles</h1>
          <p className="mt-2 text-sm text-muted">
            {pairs.length} article{pairs.length > 1 ? 's' : ''} · {published} publié
            {published > 1 ? 's' : ''} · {drafts} brouillon{drafts > 1 ? 's' : ''}
          </p>
        </div>
        <Link
          href="/admin/articles/new"
          className="inline-flex min-h-11 items-center rounded-full bg-night px-5 text-sm font-semibold text-white transition-opacity hover:opacity-90"
        >
          + Nouvel article
        </Link>
      </div>

      {deleted ? (
        <p role="status" className="mt-5 rounded-lg border border-green-200 bg-green-50 px-3 py-2 text-sm text-green-800">
          Article supprimé (versions FR et EN).
        </p>
      ) : null}

      {pairs.length === 0 ? (
        <div className="mt-8 rounded-2xl border border-dashed border-line bg-surface p-10 text-center">
          <p className="text-sm text-muted">Aucun article pour le moment.</p>
          <Link href="/admin/articles/new" className="mt-4 inline-flex text-sm font-semibold text-brand">
            Créer le premier article
          </Link>
        </div>
      ) : (
        <div className="mt-6 overflow-x-auto rounded-2xl border border-line bg-surface">
          <table className="w-full min-w-[720px] text-left text-sm">
            <thead className="border-b border-line bg-bg-alt text-xs uppercase tracking-[0.12em] text-muted">
              <tr>
                <th scope="col" className="px-4 py-3 font-medium">Article</th>
                <th scope="col" className="px-4 py-3 font-medium">Statut</th>
                <th scope="col" className="px-4 py-3 font-medium">Langues</th>
                <th scope="col" className="px-4 py-3 font-medium">Thématique</th>
                <th scope="col" className="px-4 py-3 font-medium">Date</th>
                <th scope="col" className="px-4 py-3 text-right font-medium">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line">
              {pairs.map((pair) => {
                const status = pairStatus(pair);
                return (
                  <tr key={pair.key}>
                    <td className="px-4 py-3">
                      <Link
                        href={`/admin/articles/${encodeURIComponent(pair.key)}`}
                        className="font-medium text-ink hover:text-brand"
                      >
                        {pairTitle(pair)}
                      </Link>
                      <span className="mt-0.5 block font-mono text-xs text-muted">{pair.key}</span>
                    </td>
                    <td className="px-4 py-3">
                      <span className={`inline-flex rounded-full px-2.5 py-1 text-xs font-medium ${status.className}`}>
                        {status.label}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-xs text-muted">
                      <span className={pair.fr ? 'font-medium text-ink-soft' : ''}>FR</span>
                      {' · '}
                      <span className={pair.en ? 'font-medium text-ink-soft' : ''}>EN</span>
                    </td>
                    <td className="px-4 py-3 text-ink-soft">{pairCategory(pair)}</td>
                    <td className="px-4 py-3 text-muted">{pairDate(pair)}</td>
                    <td className="px-4 py-3">
                      <div className="flex items-center justify-end gap-2">
                        <Link
                          href={`/admin/articles/${encodeURIComponent(pair.key)}`}
                          className="rounded-full border border-line px-3 py-1.5 text-xs font-medium text-ink-soft transition-colors hover:border-brand hover:text-brand"
                        >
                          Modifier
                        </Link>
                        <DeleteArticleButton articleKey={pair.key} title={pairTitle(pair)} />
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}

      <p className="mt-6 text-xs leading-relaxed text-muted">
        Les brouillons restent invisibles sur le site public. Un article publié apparaît dans le
        blog, les insights et le sitemap après revalidation.
      </p>
    </div>
  );
}
