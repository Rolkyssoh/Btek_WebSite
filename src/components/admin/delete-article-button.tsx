'use client';

import { deleteArticleAction } from '@/app/admin/articles/actions';

export function DeleteArticleButton({ articleKey, title }: { articleKey: string; title: string }) {
  return (
    <form
      action={deleteArticleAction}
      onSubmit={(event) => {
        const confirmed = window.confirm(
          `Supprimer « ${title} » ?\n\nLes versions française et anglaise seront supprimées. Cette action est irréversible.`,
        );
        if (!confirmed) event.preventDefault();
      }}
    >
      <input type="hidden" name="key" value={articleKey} />
      <button
        type="submit"
        className="rounded-full border border-red-200 px-3 py-1.5 text-xs font-medium text-red-700 transition-colors hover:border-red-400 hover:bg-red-50"
      >
        Supprimer
      </button>
    </form>
  );
}
