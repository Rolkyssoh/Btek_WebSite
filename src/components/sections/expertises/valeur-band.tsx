import { Icon, hasIcon } from '@/components/ui/icon';

/**
 * Bandeau sombre « la valeur pour nos clients » de la page Expertises
 * (maquette desktop-pages-02) : surtitre or, titre à mot accentué, quatre
 * bénéfices illustrés. Aucun chiffre de démonstration n'y figure.
 */
export function ValeurBand({
  eyebrow,
  title,
  accent,
  items,
}: {
  eyebrow: string;
  title: string;
  accent: string;
  items: { icon: string; title: string; description: string }[];
}) {
  return (
    <section className="band-night py-12">
      <div className="container-page grid gap-8 lg:grid-cols-[0.9fr_2fr] lg:items-center">
        <div>
          <span className="eyebrow text-white/60 before:bg-gold">{eyebrow}</span>
          <h2 className="display-2 mt-4 text-white">
            {title}{' '}
            <span className="text-gold-bright">{accent}</span>
          </h2>
        </div>
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {items.map((item) => (
            <li
              key={item.title}
              className="rounded-2xl border border-white/12 bg-white/[0.06] p-4 backdrop-blur-sm"
            >
              <Icon
                name={hasIcon(item.icon) ? item.icon : 'target'}
                className="size-5 text-gold"
              />
              <h3 className="mt-3 text-sm font-semibold text-white">{item.title}</h3>
              <p className="mt-1 text-xs leading-relaxed text-white/65">{item.description}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
