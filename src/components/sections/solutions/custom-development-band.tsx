import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import type { SolutionsCopy } from '@/content/pages/solutions';
import { Section, Container } from '@/components/ui/section';
import { Button } from '@/components/ui/button';
import { Icon } from '@/components/ui/icon';
import { CheckList } from '@/components/sections/cta-band';

/**
 * Bloc « Développement de logiciels sur mesure » de la page Solutions
 * (maquette desktop-04) : icône, promesse, quatre points de méthode et CTA.
 */
export function CustomDevelopmentBand({
  copy,
  href,
}: {
  copy: SolutionsCopy['custom'];
  href: string;
}) {
  return (
    <Section tone="alt">
      <Container>
        <div className="card-surface grid items-center gap-6 p-6 md:p-8 lg:grid-cols-[auto_minmax(0,1.15fr)_minmax(0,0.85fr)_auto] lg:gap-10">
          <span className="inline-flex size-14 items-center justify-center rounded-2xl bg-gold/12 text-gold-deep">
            <Icon name="code-2" className="size-7" />
          </span>

          <div>
            <span className="eyebrow">{copy.eyebrow}</span>
            <h2 className="display-3 mt-3 text-ink">
              {copy.title}{' '}
              <span className="accent-underline text-brand">{copy.accent}</span>
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-muted">{copy.body}</p>
          </div>

          <CheckList items={copy.items} />

          <div>
            <Button asChild size="md" className="whitespace-nowrap">
              <Link href={href}>
                {copy.cta.label}
                <ArrowUpRight className="size-4" aria-hidden="true" />
              </Link>
            </Button>
          </div>
        </div>
      </Container>
    </Section>
  );
}
