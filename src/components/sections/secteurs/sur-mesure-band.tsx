import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { CheckList } from '@/components/sections/cta-band';

/**
 * Bloc « développement sur mesure » de la page Secteurs : une solution adaptée
 * au secteur, sa méthode et un appel à l'action. Reprend la bande transverse
 * de la maquette desktop-pages-04.
 */
export function SurMesureBand({
  eyebrow,
  title,
  accent,
  body,
  items,
  ctaLabel,
  ctaHref,
}: {
  eyebrow: string;
  title: string;
  accent: string;
  body: string;
  items: string[];
  ctaLabel: string;
  ctaHref: string;
}) {
  return (
    <section className="section pt-0">
      <div className="container-page">
        <div className="card-surface grid gap-8 p-6 md:p-8 lg:grid-cols-[1.05fr_1fr_auto] lg:items-center">
          <div>
            <span className="eyebrow">{eyebrow}</span>
            <h2 className="display-3 mt-4 text-ink">
              {title} <span className="text-brand">{accent}</span>
            </h2>
            <p className="mt-3 max-w-md text-sm leading-relaxed text-muted">{body}</p>
          </div>
          <CheckList items={items} />
          <Button asChild size="lg" className="justify-self-start lg:justify-self-end">
            <Link href={ctaHref}>
              {ctaLabel}
              <ArrowUpRight className="size-4" aria-hidden="true" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
