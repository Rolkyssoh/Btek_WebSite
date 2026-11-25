import Link from 'next/link';
import { getCollection } from '@/content';
import type { Locale } from '@/content/schema';
import type { HomeCopy } from '@/content/pages/home';
import { collectionPath, entryPath } from '@/lib/paths';
import { Section, Container, SectionHeading } from '@/components/ui/section';
import { ExpertiseCard, SecteurCard, SolutionCard, CaseCard, ArticleCard } from '@/components/sections/cards';
import { ProcessSteps } from '@/components/sections/cta-band';
import { AllLink } from './home-hero';

/** Bloc expertises en bento : une carte sombre + cinq cartes claires. */
export async function ExpertisesSection({ locale, copy }: { locale: Locale; copy: HomeCopy }) {
  const entries = getCollection('expertises', locale);
  const [lead, ...rest] = entries;
  if (!lead) return null;

  return (
    <Section>
      <Container>
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHeading
            eyebrow={copy.expertises.eyebrow}
            title={copy.expertises.title}
            accent={copy.expertises.accent}
            intro={copy.expertises.intro}
            className="flex-1"
          />
        </div>
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <ExpertiseCard
            entry={lead}
            locale={locale}
            variant="feature"
            className="sm:col-span-2 lg:col-span-1 lg:row-span-2"
          />
          {rest.slice(0, 4).map((entry) => (
            <ExpertiseCard key={entry.data.slug} entry={entry} locale={locale} />
          ))}
          {rest[4] ? (
            <ExpertiseCard
              entry={rest[4]}
              locale={locale}
              className="sm:col-span-2 lg:col-span-2"
            />
          ) : null}
        </div>
        <div className="mt-8">
          <AllLink href={collectionPath(locale, 'expertises')} label={copy.expertises.all} />
        </div>
      </Container>
    </Section>
  );
}

/** Bloc secteurs : cinq cartes visuelles. */
export async function SecteursSection({ locale, copy }: { locale: Locale; copy: HomeCopy }) {
  const entries = getCollection('secteurs', locale);
  if (entries.length === 0) return null;

  return (
    <Section tone="alt">
      <Container>
        <SectionHeading
          eyebrow={copy.secteurs.eyebrow}
          title={copy.secteurs.title}
          accent={copy.secteurs.accent}
          intro={copy.secteurs.intro}
        />
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {entries.slice(0, 5).map((entry) => (
            <SecteurCard key={entry.data.slug} entry={entry} locale={locale} />
          ))}
        </div>
        <div className="mt-8">
          <AllLink href={collectionPath(locale, 'secteurs')} label={copy.secteurs.all} />
        </div>
      </Container>
    </Section>
  );
}

/** Bloc solutions produit. */
export async function SolutionsSection({ locale, copy }: { locale: Locale; copy: HomeCopy }) {
  const entries = getCollection('solutions', locale);
  if (entries.length === 0) return null;

  return (
    <Section>
      <Container>
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHeading
            eyebrow={copy.solutions.eyebrow}
            title={copy.solutions.title}
            accent={copy.solutions.accent}
            intro={copy.solutions.intro}
            className="flex-1"
          />
        </div>
        <div className="mt-10 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {entries.slice(0, 4).map((entry) => (
            <SolutionCard key={entry.data.slug} entry={entry} locale={locale} />
          ))}
        </div>
        <div className="mt-8">
          <AllLink href={collectionPath(locale, 'solutions')} label={copy.solutions.all} />
        </div>
      </Container>
    </Section>
  );
}

/** Bloc réalisations : trois études de cas. */
export async function CasesSection({ locale, copy }: { locale: Locale; copy: HomeCopy }) {
  const entries = getCollection('realisations', locale).filter((entry) => entry.data.authorized);
  if (entries.length === 0) return null;

  return (
    <Section tone="alt">
      <Container>
        <SectionHeading
          eyebrow={copy.realisations.eyebrow}
          title={copy.realisations.title}
          accent={copy.realisations.accent}
          intro={copy.realisations.intro}
        />
        <div className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {entries.slice(0, 3).map((entry) => (
            <CaseCard key={entry.data.slug} entry={entry} locale={locale} />
          ))}
        </div>
        <div className="mt-8">
          <AllLink href={collectionPath(locale, 'realisations')} label={copy.realisations.all} />
        </div>
      </Container>
    </Section>
  );
}

/** Bloc méthodologie : cinq étapes. */
export function MethodSection({ copy }: { copy: HomeCopy }) {
  return (
    <Section>
      <Container>
        <SectionHeading
          eyebrow={copy.method.eyebrow}
          title={copy.method.title}
          accent={copy.method.accent}
          intro={copy.method.intro}
        />
        <div className="mt-12">
          <ProcessSteps steps={copy.method.steps} />
        </div>
      </Container>
    </Section>
  );
}

/** Bloc insights : trois articles récents (P1). */
export async function InsightsSection({ locale, copy }: { locale: Locale; copy: HomeCopy }) {
  const entries = getCollection('articles', locale).slice(0, 3);
  if (entries.length === 0) return null;

  return (
    <Section tone="alt">
      <Container>
        <SectionHeading
          eyebrow={copy.insights.eyebrow}
          title={copy.insights.title}
          accent={copy.insights.accent}
          intro={copy.insights.intro}
        />
        <div className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {entries.map((entry) => (
            <ArticleCard key={entry.data.slug} entry={entry} locale={locale} />
          ))}
        </div>
        <div className="mt-8">
          <AllLink href={collectionPath(locale, 'articles')} label={copy.insights.all} />
        </div>
      </Container>
    </Section>
  );
}

/** Liens de maillage interne vers les fiches d'expertise (bas de page). */
export function CrossLinks({ locale, entries }: { locale: Locale; entries: { slug: string; title: string }[] }) {
  return (
    <ul className="flex flex-wrap gap-2">
      {entries.map((entry) => (
        <li key={entry.slug}>
          <Link
            href={entryPath(locale, 'expertises', entry.slug)}
            className="inline-flex rounded-full border border-line bg-surface px-3.5 py-1.5 text-xs font-medium text-ink-soft transition-colors hover:border-brand hover:text-brand"
          >
            {entry.title}
          </Link>
        </li>
      ))}
    </ul>
  );
}
