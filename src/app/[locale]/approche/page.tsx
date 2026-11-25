import type { Metadata } from 'next';
import { hasLocale } from 'next-intl';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import type { Locale } from '@/content/schema';
import { approcheCopy } from '@/content/pages/approche';
import { routing } from '@/i18n/routing';
import { pagePaths } from '@/lib/page-paths';
import { buildMetadata, breadcrumbJsonLd, JsonLdScript } from '@/lib/seo';
import { PageHero } from '@/components/sections/page-hero';
import { Section, Container, SectionHeading } from '@/components/ui/section';
import { Icon, hasIcon, type IconName } from '@/components/ui/icon';
import { CheckList, CtaBand } from '@/components/sections/cta-band';
import { Button } from '@/components/ui/button';

function iconName(name: string): IconName {
  return hasIcon(name) ? name : 'target';
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const l = (hasLocale(routing.locales, locale) ? locale : routing.defaultLocale) as Locale;
  const copy = approcheCopy[l];
  return buildMetadata({
    locale: l,
    title: copy.meta.title,
    description: copy.meta.description,
    paths: pagePaths.approche,
  });
}

export default async function ApprochePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  const l = locale as Locale;
  setRequestLocale(l);
  const copy = approcheCopy[l];
  const tNav = await getTranslations({ locale: l, namespace: 'nav' });

  return (
    <>
      <PageHero
        eyebrow={copy.hero.eyebrow}
        title={copy.hero.title}
        accent={copy.hero.accent}
        lead={copy.hero.lead}
        primary={{
          label: copy.hero.primary.label,
          href: `/${l}${copy.hero.primary.href}`,
        }}
        secondary={{
          label: copy.hero.secondary.label,
          href: `/${l}${copy.hero.secondary.href}`,
        }}
        highlights={copy.promise.items.map((item) => ({
          icon: item.icon,
          label: item.title,
          description: item.description,
        }))}
      />

      <Section>
        <Container>
          <SectionHeading
            eyebrow={copy.phases.eyebrow}
            title={copy.phases.title}
            accent={copy.phases.accent}
            intro={copy.phases.intro}
          />
          <div className="mt-10 space-y-4">
            {copy.phases.items.map((phase) => (
              <article key={phase.phase} className="card-surface overflow-hidden">
                <div className="grid gap-6 p-6 md:grid-cols-[auto_1fr_1fr] md:gap-10 md:p-8">
                  <div className="flex items-start gap-3 md:flex-col md:items-center">
                    <span className="inline-flex size-12 items-center justify-center rounded-xl bg-night text-gold">
                      <Icon name={iconName(phase.icon)} className="size-6" />
                    </span>
                    <span className="font-display text-sm font-semibold text-gold-ink">
                      {phase.phase}
                    </span>
                  </div>
                  <div>
                    <h3 className="font-display text-xl font-semibold text-ink">{phase.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-ink-soft">{phase.objective}</p>
                    <h4 className="mt-5 text-[0.6875rem] font-semibold uppercase tracking-[0.12em] text-muted-2">
                      {l === 'fr' ? 'Activités' : 'Activities'}
                    </h4>
                    <ul className="mt-2 space-y-1.5">
                      {phase.activities.map((activity) => (
                        <li
                          key={activity}
                          className="flex items-start gap-2 text-sm leading-relaxed text-ink-soft"
                        >
                          <span
                            className="mt-1.5 inline-block size-1.5 shrink-0 rotate-45 bg-terracotta"
                            aria-hidden="true"
                          />
                          {activity}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="rounded-xl bg-bg-alt p-5">
                    <h4 className="text-[0.6875rem] font-semibold uppercase tracking-[0.12em] text-muted-2">
                      {l === 'fr' ? 'Livrables de la phase' : 'Phase deliverables'}
                    </h4>
                    <div className="mt-3">
                      <CheckList items={phase.deliverables} />
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </Container>
      </Section>

      <Section tone="alt">
        <Container>
          <SectionHeading
            eyebrow={copy.modes.eyebrow}
            title={copy.modes.title}
            accent={copy.modes.accent}
            intro={copy.modes.intro}
          />
          <div className="mt-10 grid gap-4 md:grid-cols-2">
            {copy.modes.items.map((mode) => (
              <article key={mode.title} className="card-surface p-6">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="font-display text-lg font-semibold text-ink">{mode.title}</h3>
                  <span className="rounded-full border border-line bg-surface px-2.5 py-1 text-[0.6875rem] font-semibold uppercase tracking-[0.08em] text-muted">
                    {mode.duration}
                  </span>
                </div>
                <p className="mt-2 text-sm leading-relaxed text-muted">{mode.description}</p>
                <p className="mt-4 border-t border-line pt-3 text-xs leading-relaxed text-ink-soft">
                  <span className="font-semibold uppercase tracking-[0.1em] text-muted-2">
                    {l === 'fr' ? 'Pour qui' : 'Best for'}
                  </span>
                  <span className="mt-1 block">{mode.ideal}</span>
                </p>
              </article>
            ))}
          </div>
          <p className="mt-6 text-xs leading-relaxed text-muted">{copy.modes.note}</p>
        </Container>
      </Section>

      <Section>
        <Container>
          <SectionHeading
            eyebrow={copy.commitments.eyebrow}
            title={copy.commitments.title}
            accent={copy.commitments.accent}
            intro={copy.commitments.intro}
          />
          <ul className="mt-10 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {copy.commitments.items.map((item) => (
              <li key={item.title} className="card-surface flex items-start gap-4 p-5">
                <span className="inline-flex size-10 shrink-0 items-center justify-center rounded-xl bg-brand-soft text-brand">
                  <Icon name={iconName(item.icon)} className="size-5" />
                </span>
                <div>
                  <h3 className="text-[0.9375rem] font-semibold text-ink">{item.title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted">{item.description}</p>
                </div>
              </li>
            ))}
          </ul>
        </Container>
      </Section>

      <Section tone="alt">
        <Container>
          <div className="grid gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
            <div>
              <SectionHeading
                eyebrow={copy.governance.eyebrow}
                title={copy.governance.title}
                accent={copy.governance.accent}
                intro={copy.governance.intro}
                align="stack"
              />
            </div>
            <ul className="space-y-3">
              {copy.governance.rituals.map((ritual) => (
                <li key={ritual.title} className="card-surface p-5">
                  <span className="text-[0.625rem] font-semibold uppercase tracking-[0.12em] text-gold-ink">
                    {ritual.cadence}
                  </span>
                  <h3 className="mt-1.5 text-[0.9375rem] font-semibold text-ink">{ritual.title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted">{ritual.description}</p>
                </li>
              ))}
            </ul>
          </div>
          <div className="mt-12 card-surface p-6 md:p-8">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <h3 className="font-display text-lg font-semibold text-ink">
                {copy.governance.artifactsTitle}
              </h3>
              <Button asChild variant="secondary" size="sm">
                <Link href={`/${l}/contact`}>
                  {copy.hero.primary.label}
                  <ArrowUpRight className="size-4" aria-hidden="true" />
                </Link>
              </Button>
            </div>
            <div className="mt-5 grid gap-x-8 gap-y-2 sm:grid-cols-2">
              <CheckList items={copy.governance.artifacts.slice(0, 3)} />
              <CheckList items={copy.governance.artifacts.slice(3)} />
            </div>
          </div>
        </Container>
      </Section>

      <CtaBand
        title={copy.cta.title}
        accent={copy.cta.accent}
        body={copy.cta.body}
        ctaLabel={copy.cta.label}
        ctaHref={`/${l}/contact`}
        secondary={{
          label: copy.cta.secondary.label,
          href: `/${l}${copy.cta.secondary.href}`,
        }}
      />

      <JsonLdScript
        data={breadcrumbJsonLd(
          [
            { name: copy.meta.title, path: '/' },
            { name: tNav('approche'), path: pagePaths.approche[l] },
          ],
          l,
        )}
      />
    </>
  );
}
