import type { Metadata } from 'next';
import { hasLocale } from 'next-intl';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import type { Locale } from '@/content/schema';
import { renfortCopy } from '@/content/pages/renfort';
import { routing } from '@/i18n/routing';
import { pagePaths } from '@/lib/page-paths';
import { buildMetadata, breadcrumbJsonLd, JsonLdScript } from '@/lib/seo';
import { PageHero } from '@/components/sections/page-hero';
import { Section, Container, SectionHeading } from '@/components/ui/section';
import { Icon, hasIcon, type IconName } from '@/components/ui/icon';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { CtaBand } from '@/components/sections/cta-band';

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
  const copy = renfortCopy[l];
  return buildMetadata({
    locale: l,
    title: copy.meta.title,
    description: copy.meta.description,
    paths: pagePaths.renfort,
  });
}

export default async function RenfortPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  const l = locale as Locale;
  setRequestLocale(l);
  const copy = renfortCopy[l];
  const tNav = await getTranslations({ locale: l, namespace: 'nav' });

  return (
    <>
      <PageHero
        eyebrow={copy.hero.eyebrow}
        title={copy.hero.title}
        accent={copy.hero.accent}
        lead={copy.hero.lead}
        primary={{ label: copy.hero.primary.label, href: `/${l}${copy.hero.primary.href}` }}
        secondary={{ label: copy.hero.secondary.label, href: `/${l}${copy.hero.secondary.href}` }}
        highlights={copy.hero.highlights}
      />

      <Section>
        <Container>
          <SectionHeading
            eyebrow={copy.useCases.eyebrow}
            title={copy.useCases.title}
            accent={copy.useCases.accent}
            intro={copy.useCases.intro}
          />
          <ul className="mt-10 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
            {copy.useCases.items.map((item) => (
              <li key={item.title} className="card-surface flex flex-col p-5">
                <span className="inline-flex size-11 items-center justify-center rounded-xl bg-brand-soft text-brand">
                  <Icon name={iconName(item.icon)} className="size-5" />
                </span>
                <h3 className="mt-4 text-[0.9375rem] font-semibold text-ink">{item.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-muted">{item.description}</p>
              </li>
            ))}
          </ul>
        </Container>
      </Section>

      <Section tone="alt">
        <Container>
          <SectionHeading
            eyebrow={copy.profiles.eyebrow}
            title={copy.profiles.title}
            accent={copy.profiles.accent}
            intro={copy.profiles.intro}
          />
          <ul className="mt-10 grid gap-4 md:grid-cols-2">
            {copy.profiles.items.map((profile) => (
              <li key={profile.title} className="card-surface flex flex-col p-6">
                <h3 className="font-display text-lg font-semibold text-ink">{profile.title}</h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">{profile.description}</p>
                <div className="mt-4 flex flex-wrap gap-1.5 border-t border-line pt-4">
                  {profile.skills.map((skill) => (
                    <Badge key={skill} tone="neutral">
                      {skill}
                    </Badge>
                  ))}
                </div>
              </li>
            ))}
          </ul>
          <p className="mt-5 text-xs leading-relaxed text-muted">{copy.profiles.note}</p>
        </Container>
      </Section>

      <Section>
        <Container>
          <SectionHeading
            eyebrow={copy.modes.eyebrow}
            title={copy.modes.title}
            accent={copy.modes.accent}
            intro={copy.modes.intro}
          />
          <ul className="mt-10 grid gap-4 md:grid-cols-3">
            {copy.modes.items.map((mode) => (
              <li key={mode.title} className="card-surface flex flex-col p-6">
                <h3 className="font-display text-lg font-semibold text-ink">{mode.title}</h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">{mode.description}</p>
                <p className="mt-4 border-t border-line pt-3 text-xs leading-relaxed text-ink-soft">
                  <span className="font-semibold uppercase tracking-[0.1em] text-muted-2">
                    {l === 'fr' ? 'Adapté à' : 'Best for'}
                  </span>
                  <span className="mt-1 block">{mode.bestFor}</span>
                </p>
              </li>
            ))}
          </ul>
          <p className="mt-5 text-xs leading-relaxed text-muted">{copy.modes.note}</p>
        </Container>
      </Section>

      <Section tone="alt">
        <Container>
          <SectionHeading
            eyebrow={copy.process.eyebrow}
            title={copy.process.title}
            accent={copy.process.accent}
            intro={copy.process.intro}
          />
          <ol className="mt-10 grid gap-4 md:grid-cols-3">
            {copy.process.steps.map((step) => (
              <li key={step.step} className="card-surface flex flex-col p-6">
                <div className="flex items-center justify-between">
                  <span className="font-display text-sm font-semibold text-gold-ink">{step.step}</span>
                </div>
                <h3 className="mt-3 font-display text-lg font-semibold text-ink">{step.title}</h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">{step.description}</p>
                <p className="mt-4 border-t border-line pt-3 text-xs font-medium text-brand">
                  {step.detail}
                </p>
              </li>
            ))}
          </ol>
        </Container>
      </Section>

      <Section>
        <Container>
          <SectionHeading
            eyebrow={copy.guarantees.eyebrow}
            title={copy.guarantees.title}
            accent={copy.guarantees.accent}
            intro={copy.guarantees.intro}
          />
          <ul className="mt-10 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {copy.guarantees.items.map((item) => (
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
          <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
            <SectionHeading
              eyebrow={copy.faq.eyebrow}
              title={copy.faq.title}
              accent={copy.faq.accent}
              align="stack"
            />
            <ul className="space-y-3">
              {copy.faq.items.map((item) => (
                <li key={item.question}>
                  <details className="card-surface group p-5">
                    <summary className="flex cursor-pointer items-center justify-between gap-4 text-[0.9375rem] font-semibold text-ink marker:content-none">
                      {item.question}
                      <ArrowRight
                        className="size-4 shrink-0 text-brand transition-transform group-open:rotate-90"
                        aria-hidden="true"
                      />
                    </summary>
                    <p className="mt-3 text-sm leading-relaxed text-muted">{item.answer}</p>
                  </details>
                </li>
              ))}
            </ul>
          </div>
          <div className="mt-8">
            <Button asChild>
              <Link href={`/${l}/contact?service=renfort`}>
                {copy.cta.label}
                <ArrowUpRight className="size-4" aria-hidden="true" />
              </Link>
            </Button>
          </div>
        </Container>
      </Section>

      <CtaBand
        title={copy.cta.title}
        accent={copy.cta.accent}
        body={copy.cta.body}
        ctaLabel={copy.cta.label}
        ctaHref={`/${l}/contact?service=renfort`}
        secondary={{
          label: copy.cta.secondary.label,
          href: `/${l}${copy.cta.secondary.href}`,
        }}
      />

      <JsonLdScript
        data={breadcrumbJsonLd(
          [
            { name: copy.meta.title, path: '/' },
            { name: tNav('renfort'), path: pagePaths.renfort[l] },
          ],
          l,
        )}
      />
    </>
  );
}
