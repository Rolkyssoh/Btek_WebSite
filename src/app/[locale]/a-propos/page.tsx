import type { Metadata } from 'next';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import { hasLocale } from 'next-intl';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { routing } from '@/i18n/routing';
import type { Locale } from '@/content/schema';
import { aproposCopy } from '@/content/pages/apropos';
import { href, pagePaths } from '@/lib/page-paths';
import { buildMetadata } from '@/lib/seo';
import { PageHero } from '@/components/sections/page-hero';
import { CtaBand, CheckList } from '@/components/sections/cta-band';
import { Section, Container, SectionHeading, Eyebrow } from '@/components/ui/section';
import { Badge } from '@/components/ui/badge';
import { DemoBadge } from '@/components/ui/demo-badge';
import { Icon, hasIcon, type IconName } from '@/components/ui/icon';

/**
 * Section « Notre équipe » masquée temporairement (demande du maître d'ouvrage) :
 * les profils affichés sont des exemples, avec des noms fictifs. Repasser à
 * `true` pour la réafficher, une fois l'équipe réelle et les autorisations obtenues.
 */
const SHOW_TEAM_SECTION = false;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const copy = aproposCopy[locale as Locale] ?? aproposCopy.fr;
  return buildMetadata({
    locale: locale as Locale,
    title: copy.meta.title,
    description: copy.meta.description,
    paths: pagePaths.apropos,
  });
}

function toIconName(name: string): IconName {
  return (hasIcon(name) ? name : 'target') as IconName;
}

/** Page « À propos » — maquette desktop 06 (mission, histoire, trajectoire). */
export default async function AproposPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  setRequestLocale(locale);

  const copy = aproposCopy[locale as Locale];
  const tNav = await getTranslations({ locale, namespace: 'nav' });
  const tActions = await getTranslations({ locale, namespace: 'actions' });

  const cards = [
    { key: 'mission', title: copy.cards.mission.title, icon: 'compass' },
    { key: 'vision', title: copy.cards.vision.title, icon: 'target' },
    { key: 'values', title: copy.cards.values.title, icon: 'sparkles' },
    { key: 'approach', title: copy.cards.approach.title, icon: 'layers' },
  ] as const;

  return (
    <>
      <PageHero
        eyebrow={copy.hero.eyebrow}
        title={copy.hero.title}
        accent={copy.hero.accent}
        lead={copy.hero.lead}
        primary={{ label: tNav('cta'), href: href(locale as Locale, pagePaths.contact) }}
        secondary={{
          label: copy.hero.secondary.label,
          href: href(locale as Locale, pagePaths.expertises),
        }}
        highlights={copy.axes}
      />

      <Section>
        <Container>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {cards.map((card) => (
              <article
                key={card.key}
                className="card-surface flex h-full flex-col p-6"
                aria-labelledby={`apropos-${card.key}`}
              >
                <span className="inline-flex size-11 items-center justify-center rounded-xl bg-gold/12 text-gold-deep">
                  <Icon name={toIconName(card.icon)} className="size-5" />
                </span>
                <h2
                  id={`apropos-${card.key}`}
                  className="mt-4 font-display text-lg font-semibold text-ink"
                >
                  {card.title}
                </h2>
                {card.key === 'values' ? (
                  <CheckList items={copy.cards.values.items} className="mt-3" />
                ) : (
                  <p className="mt-2 text-sm leading-relaxed text-muted">
                    {card.key === 'mission'
                      ? copy.cards.mission.body
                      : card.key === 'vision'
                        ? copy.cards.vision.body
                        : copy.cards.approach.body}
                  </p>
                )}
              </article>
            ))}
          </div>
        </Container>
      </Section>

      <Section tone="alt">
        <Container>
          <div className="grid items-start gap-10 lg:grid-cols-[0.86fr_1.14fr] lg:gap-16">
            <figure className="mx-auto w-full max-w-md lg:mx-0 lg:max-w-none">
              <div className="relative aspect-[4/5] overflow-hidden rounded-2xl border border-line shadow-[var(--shadow-card)]">
                <Image
                  src="/images/apropos/founder.jpg"
                  alt={copy.history.imageAlt}
                  fill
                  sizes="(min-width: 1024px) 38vw, 92vw"
                  className="object-cover"
                />
              </div>
              <figcaption className="mt-4 flex flex-wrap items-center gap-x-2 gap-y-1">
                <span className="font-display text-sm font-semibold text-ink">
                  {copy.history.founderLabel}
                </span>
                <span className="text-sm text-muted">{copy.history.founderRole}</span>
                <DemoBadge />
              </figcaption>
            </figure>

            <div className="space-y-10">
              <div>
                <Eyebrow>{copy.history.eyebrow}</Eyebrow>
                <h2 className="display-2 mt-4 text-ink">{copy.history.title}</h2>
                {copy.history.paragraphs.map((paragraph) => (
                  <p key={paragraph} className="body-text mt-4">
                    {paragraph}
                  </p>
                ))}
              </div>

              <div className="rule-left">
                <Eyebrow>{copy.positioning.eyebrow}</Eyebrow>
                <h2 className="display-2 mt-4 text-ink">
                  {copy.positioning.title}{' '}
                  <span className="accent-word">{copy.positioning.accent}</span>
                </h2>
                <p className="body-text mt-4">{copy.positioning.body}</p>
              </div>
            </div>
          </div>
        </Container>
      </Section>

      <Section>
        <Container>
          <SectionHeading
            eyebrow={copy.trajectory.eyebrow}
            title={copy.trajectory.title}
            accent={copy.trajectory.accent}
            intro={copy.trajectory.intro}
          />
          <div className="relative mt-12">
            <span
              className="absolute inset-x-0 top-[22px] hidden h-px bg-line lg:block"
              aria-hidden="true"
            />
            <ol className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
              {copy.trajectory.steps.map((step) => (
                <li key={step.period} className="relative">
                  <div className="flex flex-wrap items-center gap-3">
                    <span className="relative z-10 inline-flex size-11 items-center justify-center rounded-xl border border-line bg-surface text-gold-deep shadow-sm">
                      <Icon name={toIconName(step.icon)} className="size-5" />
                    </span>
                    <Badge tone="gold">{step.period}</Badge>
                  </div>
                  <h3 className="mt-4 font-display text-base font-semibold text-ink">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{step.body}</p>
                </li>
              ))}
            </ol>
          </div>
        </Container>
      </Section>

      <Section tone="alt">
        <Container>
          <SectionHeading
            eyebrow={copy.reasons.eyebrow}
            title={copy.reasons.title}
            accent={copy.reasons.accent}
          />
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {copy.reasons.items.map((item) => (
              <div key={item.title} className="flex h-full flex-col">
                <span className="inline-flex size-11 items-center justify-center rounded-xl border border-line bg-surface text-gold-deep shadow-sm">
                  <Icon name={toIconName(item.icon)} className="size-5" />
                </span>
                <h3 className="mt-4 font-display text-base font-semibold text-ink">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{item.body}</p>
              </div>
            ))}
          </div>
        </Container>
      </Section>

      {SHOW_TEAM_SECTION && (
      <Section id="equipe">
        <Container>
          <SectionHeading
            eyebrow={copy.team.eyebrow}
            title={copy.team.title}
            accent={copy.team.accent}
            intro={copy.team.intro}
          />
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {copy.team.members.map((member) => (
              <article key={member.name} className="card-surface flex h-full flex-col p-6">
                <div className="flex items-center gap-4">
                  {member.photo ? (
                    <span className="relative size-14 shrink-0 overflow-hidden rounded-full border border-line bg-bg-alt">
                      <Image
                        src={member.photo}
                        alt={copy.team.photoAlt.replace('{name}', member.name)}
                        fill
                        sizes="56px"
                        className="object-cover"
                      />
                    </span>
                  ) : (
                    <span
                      aria-hidden="true"
                      className="inline-flex size-14 shrink-0 items-center justify-center rounded-full bg-night font-display text-base font-semibold text-gold"
                    >
                      {member.initials}
                    </span>
                  )}
                  <div>
                    <h3 className="font-display text-base font-semibold text-ink">
                      {member.name}
                    </h3>
                    <p className="mt-1 text-sm text-brand">{member.role}</p>
                  </div>
                </div>
                <p className="mt-4 text-sm leading-relaxed text-muted">{member.focus}</p>
              </article>
            ))}
          </div>
          <p className="mt-6 flex flex-wrap items-center gap-2 text-xs leading-relaxed text-muted">
            <DemoBadge />
            {copy.team.note}
          </p>
        </Container>
      </Section>
      )}

      <CtaBand
        title={copy.cta.title}
        accent={copy.cta.accent}
        body={copy.cta.body}
        ctaLabel={tActions('contact')}
        ctaHref={href(locale as Locale, pagePaths.contact)}
        secondary={{
          label: copy.cta.secondary.label,
          href: href(locale as Locale, pagePaths.expertises),
        }}
      />
    </>
  );
}
