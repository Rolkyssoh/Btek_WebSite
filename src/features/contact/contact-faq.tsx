'use client';

import * as Accordion from '@radix-ui/react-accordion';
import { ChevronDown, HelpCircle } from 'lucide-react';

/**
 * FAQ de la page Contact — accordéon accessible (Radix Accordion).
 * Réponses dépliées au clavier (Entrée / Espace, flèches, Home / End gérées
 * par Radix), cibles tactiles ≥ 44 px et focus visible natif.
 */
export function ContactFaq({
  items,
}: {
  items: { id: string; question: string; answer: string }[];
}) {
  return (
    <Accordion.Root type="single" collapsible className="space-y-3">
      {items.map((item) => (
        <Accordion.Item
          key={item.id}
          value={item.id}
          className="overflow-hidden rounded-xl border border-line bg-surface shadow-[var(--shadow-card)]"
        >
          <Accordion.Header className="m-0">
            <Accordion.Trigger className="group flex min-h-11 w-full items-center gap-3 px-4 py-3.5 text-left transition-colors hover:bg-bg-alt focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-ring">
              <span
                className="inline-flex size-8 shrink-0 items-center justify-center rounded-full bg-gold/15 text-gold-deep"
                aria-hidden="true"
              >
                <HelpCircle className="size-4" />
              </span>
              <span className="flex-1 text-sm font-semibold text-ink">{item.question}</span>
              <ChevronDown
                className="size-4 shrink-0 text-muted transition-transform duration-200 group-data-[state=open]:rotate-180 motion-reduce:transition-none"
                aria-hidden="true"
              />
            </Accordion.Trigger>
          </Accordion.Header>
          <Accordion.Content className="overflow-hidden">
            <p className="px-4 pb-4 pl-15 text-sm leading-relaxed text-muted">{item.answer}</p>
          </Accordion.Content>
        </Accordion.Item>
      ))}
    </Accordion.Root>
  );
}
