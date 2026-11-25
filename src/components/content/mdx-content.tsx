import { MDXRemote } from 'next-mdx-remote/rsc';
import remarkGfm from 'remark-gfm';

/**
 * Rendu des corps MDX versionnés (CDC §11). Le balisage autorisé est celui du
 * Markdown : titres, paragraphes, listes, liens, emphase. Aucun composant
 * arbitraire n'est exposé aux contenus.
 */
export function MdxContent({ source, className }: { source: string; className?: string }) {
  return (
    <div className={className ?? 'prose-content'}>
      <MDXRemote
        source={source}
        options={{
          mdxOptions: {
            remarkPlugins: [remarkGfm],
          },
        }}
      />
    </div>
  );
}
