import { DemoBadge } from '@/components/ui/demo-badge';
import { Icon, hasIcon } from '@/components/ui/icon';

export type OpportuniteStat = {
  key: string;
  icon: string;
  label: string;
  value: string;
  description: string;
};

/**
 * Bandeau sombre « les opportunités du digital par secteur » de la page
 * Secteurs (maquette desktop-pages-03). Les ordres de grandeur sont des
 * contenus de démonstration : le bandeau porte donc un DemoBadge explicite.
 */
export function OpportunitesBand({
  eyebrow,
  title,
  accent,
  body,
  stats,
}: {
  eyebrow: string;
  title: string;
  accent: string;
  body: string;
  stats: OpportuniteStat[];
}) {
  if (stats.length === 0) return null;

  return (
    <section className="band-gradient night-pattern relative overflow-hidden py-12">
      <div className="container-page relative grid gap-8 lg:grid-cols-[0.9fr_2fr] lg:items-center">
        <div>
          <span className="eyebrow text-white/60 before:bg-gold">{eyebrow}</span>
          <h2 className="display-2 mt-4 text-white">
            {title}{' '}
            <span className="text-gold-bright">{accent}</span>
          </h2>
          <p className="mt-3 max-w-sm text-sm leading-relaxed text-white/65">{body}</p>
          <DemoBadge className="mt-4 border-gold/50 text-gold-bright" />
        </div>
        <dl className="grid grid-cols-2 gap-3 md:grid-cols-3 xl:grid-cols-5">
          {stats.map((stat) => (
            <div
              key={stat.key}
              className="rounded-2xl border border-white/12 bg-white/[0.06] p-4 backdrop-blur-sm"
            >
              <dt className="flex flex-col items-start">
                <Icon
                  name={hasIcon(stat.icon) ? stat.icon : 'trending-up'}
                  className="size-5 text-gold"
                />
                <span className="mt-3 text-[0.6875rem] font-semibold uppercase tracking-[0.1em] text-white/60">
                  {stat.label}
                </span>
              </dt>
              <dd className="mt-1 font-display text-2xl font-semibold text-gold-bright">
                {stat.value}
              </dd>
              <dd className="mt-1 text-xs leading-snug text-white/65">{stat.description}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
