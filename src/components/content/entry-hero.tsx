import Image from 'next/image';
import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';
import { Badge } from '@/components/ui/badge';
import { DemoBadge } from '@/components/ui/demo-badge';
import { Breadcrumb, type Crumb } from '@/components/ui/breadcrumb';

export type EntryHeroGalleryImage = {
  src: string;
  alt: string;
  width?: number;
  height?: number;
};

function galleryRatio(image: EntryHeroGalleryImage): number {
  return image.width && image.height ? image.width / image.height : 1.6;
}

function galleryAspectRatio(image: EntryHeroGalleryImage): string {
  return image.width && image.height ? `${image.width} / ${image.height}` : '16 / 10';
}

/**
 * Mosaïque d'images de mise en avant : la première en grand, les suivantes
 * sur une ligne, à hauteurs égales (colonnes proportionnelles à leurs ratios)
 * pour afficher chaque photo entière, sans recadrage.
 */
function HeroGallery({ images }: { images: EntryHeroGalleryImage[] }) {
  const [first, ...rest] = images;
  if (!first) return null;

  return (
    <div className="grid gap-3">
      <div
        className="relative overflow-hidden rounded-2xl border border-line shadow-[var(--shadow-card)]"
        style={{ aspectRatio: galleryAspectRatio(first) }}
      >
        <Image
          src={first.src}
          alt={first.alt}
          fill
          priority
          sizes="(min-width: 1024px) 46vw, 92vw"
          className="object-cover"
        />
      </div>
      {rest.length > 0 ? (
        <div
          className="grid gap-3"
          style={{
            gridTemplateColumns: rest
              .map((image) => `minmax(0, ${galleryRatio(image)}fr)`)
              .join(' '),
          }}
        >
          {rest.map((image) => (
            <div
              key={image.src}
              className="relative overflow-hidden rounded-2xl border border-line shadow-[var(--shadow-card)]"
              style={{ aspectRatio: galleryAspectRatio(image) }}
            >
              <Image
                src={image.src}
                alt={image.alt}
                fill
                sizes="(min-width: 1024px) 23vw, 46vw"
                className="object-cover"
              />
            </div>
          ))}
        </div>
      ) : null}
    </div>
  );
}

/**
 * En-tête commun aux pages de détail (fiche expertise, secteur, solution,
 * étude de cas, article) : fil d'Ariane, surtitre, titre, chapô, métadonnées
 * et visuel. Aligné sur le langage graphique des maquettes.
 */
export function EntryHero({
  breadcrumb,
  breadcrumbLabel,
  eyebrow,
  title,
  lead,
  image,
  imageAlt,
  gallery,
  meta,
  demo = false,
  actions,
  className,
}: {
  breadcrumb: Crumb[];
  breadcrumbLabel: string;
  eyebrow?: string;
  title: string;
  lead: string;
  image?: string;
  imageAlt?: string;
  gallery?: EntryHeroGalleryImage[];
  meta?: { label: string; value: ReactNode }[];
  demo?: boolean;
  actions?: ReactNode;
  className?: string;
}) {
  const hasGallery = gallery !== undefined && gallery.length > 0;
  const hasImage = hasGallery || Boolean(image);

  return (
    <section className={cn('relative overflow-hidden bg-bg', className)}>
      <div className="hero-glow absolute inset-0" aria-hidden="true" />
      <div className="container-page relative pb-12 pt-7">
        <Breadcrumb items={breadcrumb} label={breadcrumbLabel} />
        <div
          className={cn(
            'mt-7 grid gap-10',
            hasImage ? 'lg:grid-cols-[1.05fr_0.95fr] lg:items-center' : 'max-w-4xl',
          )}
        >
          <div>
            <div className="flex flex-wrap items-center gap-2">
              {eyebrow ? <span className="eyebrow">{eyebrow}</span> : null}
              {demo ? <DemoBadge /> : null}
            </div>
            <h1 className="display-2 mt-4 text-ink">{title}</h1>
            <p className="lead rule-left mt-5 max-w-2xl">{lead}</p>
            {meta && meta.length > 0 ? (
              <dl className="mt-7 flex flex-wrap gap-x-8 gap-y-4">
                {meta.map((item) => (
                  <div key={item.label}>
                    <dt className="text-[0.6875rem] font-semibold uppercase tracking-[0.12em] text-muted-2">
                      {item.label}
                    </dt>
                    <dd className="mt-1 text-sm font-medium text-ink">{item.value}</dd>
                  </div>
                ))}
              </dl>
            ) : null}
            {actions ? <div className="mt-7 flex flex-wrap items-center gap-3">{actions}</div> : null}
          </div>
          {hasGallery ? (
            <HeroGallery images={gallery} />
          ) : image ? (
            <div className="relative overflow-hidden rounded-2xl border border-line shadow-[var(--shadow-card)]">
              <Image
                src={image}
                alt={imageAlt ?? ''}
                width={1200}
                height={800}
                priority
                sizes="(min-width: 1024px) 46vw, 92vw"
                className="h-full w-full object-cover"
              />
            </div>
          ) : null}
        </div>
      </div>
    </section>
  );
}

/** Bandeau de tags/métadonnées compact pour les listes. */
export function EntryTags({ tags }: { tags: string[] }) {
  return (
    <div className="flex flex-wrap gap-2">
      {tags.map((tag) => (
        <Badge key={tag} tone="neutral">
          {tag}
        </Badge>
      ))}
    </div>
  );
}
