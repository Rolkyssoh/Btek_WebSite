import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { hasLocale } from 'next-intl';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { routing } from '@/i18n/routing';
import { getCollection } from '@/content';
import type { Locale } from '@/content/schema';
import { contactPageCopy } from '@/content/pages/contact';
import { isContactService } from '@/lib/contact-schema';
import { href, pagePaths } from '@/lib/page-paths';
import { legalPath } from '@/lib/paths';
import { buildMetadata } from '@/lib/seo';
import { PageHero } from '@/components/sections/page-hero';
import { CtaBand } from '@/components/sections/cta-band';
import { Section, Container, Eyebrow } from '@/components/ui/section';
import { DemoBadge } from '@/components/ui/demo-badge';
import { Icon, hasIcon, type IconName } from '@/components/ui/icon';
import { ContactForm } from '@/features/contact/contact-form';
import { ContactFaq } from '@/features/contact/contact-faq';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const copy = contactPageCopy[locale as Locale] ?? contactPageCopy.fr;
  return buildMetadata({
    locale: locale as Locale,
    title: copy.meta.title,
    description: copy.meta.description,
    paths: pagePaths.contact,
  });
}

function iconAt(items: { icon: string }[], index: number, fallback: IconName): IconName {
  const item = items[index];
  if (!item) return fallback;
  return hasIcon(item.icon) ? item.icon : fallback;
}

/** Page Contact — maquette desktop 07 (formulaire, coordonnées, FAQ, CTA). */
export default async function ContactPage({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string }>;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  setRequestLocale(locale);

  const localeTyped = locale as Locale;
  const copy = contactPageCopy[localeTyped];
  const t = await getTranslations({ locale, namespace: 'contact' });

  // Préremplissage du type de besoin depuis un CTA (`?service=…`), validé
  // contre la liste du contrat : aucune valeur arbitraire n'atteint le formulaire.
  const query = await searchParams;
  const rawService = Array.isArray(query.service) ? query.service[0] : query.service;
  const defaultService = isContactService(rawService) ? rawService : undefined;

  const sectors = getCollection('secteurs', localeTyped).map((entry) => ({
    value: entry.data.translationKey,
    label: entry.data.title,
  }));

  const faqItems = copy.faq.ids.map((id, index) => ({
    id,
    question: t(`faq.q${index + 1}`),
    answer: t(`faq.a${index + 1}`),
  }));

  const modeItems = [
    { icon: iconAt(copy.mode.items, 0, 'monitor'), title: t('modeVisio'), description: t('modeVisioDesc') },
    { icon: iconAt(copy.mode.items, 1, 'phone'), title: t('modePhone'), description: t('modePhoneDesc') },
    { icon: iconAt(copy.mode.items, 2, 'map-pin'), title: t('modeOnsite'), description: t('modeOnsiteDesc') },
  ];

  const processItems = [1, 2, 3, 4].map((step) => ({
    icon: iconAt(copy.process.items, step - 1, 'target'),
    title: t(`process${step}`),
    description: t(`process${step}Desc`),
  }));

  const whyItems = [1, 2, 3].map((item) => ({
    icon: iconAt(copy.why.items, item - 1, 'shield-check'),
    title: t(`why${item}`),
    description: t(`why${item}Desc`),
  }));

  return (
    <>
      <PageHero
        eyebrow={copy.hero.eyebrow}
        title={copy.hero.title}
        accent={copy.hero.accent}
        lead={copy.hero.lead}
        primary={{ label: copy.hero.primary, href: '#formulaire' }}
        secondary={{ label: copy.hero.secondary, href: '#coordonnees' }}
      />

      <Section id="formulaire">
        <Container>
          <div className="grid items-start gap-6 lg:grid-cols-[1.5fr_1fr] lg:gap-8">
            <div className="card-surface p-5 sm:p-7 lg:p-8">
              <div className="flex items-start gap-4">
                <span className="inline-flex size-12 shrink-0 items-center justify-center rounded-xl bg-gold/12 text-gold-deep">
                  <Mail className="size-6" aria-hidden="true" />
                </span>
                <div>
                  <h2 className="display-3 text-ink">{copy.form.title}</h2>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{copy.form.intro}</p>
                </div>
              </div>
              <ContactForm
                locale={localeTyped}
                defaultService={defaultService}
                sectorOptions={sectors}
                privacyHref={legalPath(localeTyped, 'confidentialite')}
              />
            </div>

            <aside id="coordonnees" className="space-y-4">
              <div className="band-gradient night-pattern relative overflow-hidden rounded-2xl p-6">
                <h2 className="display-3 text-white">{copy.coords.title}</h2>
                <p className="mt-2 text-sm leading-relaxed text-white/70">{copy.coords.intro}</p>
                <ul className="mt-5 grid grid-cols-1 gap-4 text-sm">
                  <li className="flex items-start gap-3">
                    <Phone className="mt-0.5 size-4 shrink-0 text-gold" aria-hidden="true" />
                    <div>
                      <span className="block text-[0.6875rem] font-semibold uppercase tracking-[0.12em] text-white/65">
                        {t('phone')}
                      </span>
                      <a
                        href={copy.coords.phoneHref}
                        className="font-medium text-white transition-colors hover:text-gold-bright"
                      >
                        {copy.coords.phone}
                      </a>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <MessageCircle className="mt-0.5 size-4 shrink-0 text-gold" aria-hidden="true" />
                    <div>
                      <span className="block text-[0.6875rem] font-semibold uppercase tracking-[0.12em] text-white/65">
                        {t('whatsapp')}
                      </span>
                      <a
                        href={copy.coords.whatsappHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-medium text-white transition-colors hover:text-gold-bright"
                      >
                        {copy.coords.whatsapp}
                      </a>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <Mail className="mt-0.5 size-4 shrink-0 text-gold" aria-hidden="true" />
                    <div>
                      <span className="block text-[0.6875rem] font-semibold uppercase tracking-[0.12em] text-white/65">
                        {t('email')}
                      </span>
                      <a
                        href={copy.coords.emailHref}
                        className="font-medium text-white transition-colors hover:text-gold-bright"
                      >
                        {copy.coords.email}
                      </a>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <MapPin className="mt-0.5 size-4 shrink-0 text-gold" aria-hidden="true" />
                    <div>
                      <span className="block text-[0.6875rem] font-semibold uppercase tracking-[0.12em] text-white/65">
                        {t('address')}
                      </span>
                      <span className="font-medium text-white">{copy.coords.addressLine}</span>
                      <span className="mt-0.5 block text-xs text-white/70">{t('addressNote')}</span>
                    </div>
                  </li>
                </ul>
                <div className="mt-5 flex flex-wrap items-center gap-2 border-t border-white/15 pt-4">
                  <DemoBadge className="border-gold/50 text-gold-bright" />
                  <p className="text-xs leading-relaxed text-white/70">{t('demoFields')}</p>
                </div>
              </div>

              <div className="card-surface p-6">
                <h2 className="font-display text-lg font-semibold text-ink">{copy.mode.title}</h2>
                <p className="mt-1.5 text-sm leading-relaxed text-muted">{copy.mode.intro}</p>
                <ul className="mt-4 space-y-3">
                  {modeItems.map((item) => (
                    <li key={item.title} className="flex items-start gap-3">
                      <span className="inline-flex size-9 shrink-0 items-center justify-center rounded-lg bg-brand-soft text-brand">
                        <Icon name={item.icon} className="size-4" />
                      </span>
                      <div>
                        <p className="text-sm font-semibold text-ink">{item.title}</p>
                        <p className="text-xs leading-relaxed text-muted">{item.description}</p>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="card-surface p-6">
                <h2 className="font-display text-lg font-semibold text-ink">
                  {copy.process.title}
                </h2>
                <p className="mt-1.5 text-sm leading-relaxed text-muted">{copy.process.intro}</p>
                <ol className="mt-4 grid grid-cols-2 gap-4">
                  {processItems.map((item, index) => (
                    <li key={item.title}>
                      <div className="flex items-center gap-2">
                        <span className="inline-flex size-8 items-center justify-center rounded-lg bg-gold/12 text-gold-deep">
                          <Icon name={item.icon} className="size-4" />
                        </span>
                        <span className="font-display text-xs font-semibold text-muted">
                          {String(index + 1).padStart(2, '0')}
                        </span>
                      </div>
                      <p className="mt-2 text-sm font-semibold text-ink">{item.title}</p>
                      <p className="mt-0.5 text-xs leading-relaxed text-muted">
                        {item.description}
                      </p>
                    </li>
                  ))}
                </ol>
              </div>

              <div className="card-surface p-6">
                <h2 className="font-display text-lg font-semibold text-ink">{copy.why.title}</h2>
                <ul className="mt-4 space-y-3">
                  {whyItems.map((item) => (
                    <li key={item.title} className="flex items-start gap-3">
                      <span className="inline-flex size-9 shrink-0 items-center justify-center rounded-lg bg-gold/12 text-gold-deep">
                        <Icon name={item.icon} className="size-4" />
                      </span>
                      <div>
                        <p className="text-sm font-semibold text-ink">{item.title}</p>
                        <p className="text-xs leading-relaxed text-muted">{item.description}</p>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            </aside>
          </div>
        </Container>
      </Section>

      <Section tone="alt" id="faq">
        <Container>
          <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:items-start lg:gap-16">
            <div>
              <Eyebrow>{copy.faq.eyebrow}</Eyebrow>
              <h2 className="display-2 mt-4 text-ink">{copy.faq.title}</h2>
              <p className="lead rule-left mt-5 max-w-sm">{copy.faq.intro}</p>
            </div>
            <ContactFaq items={faqItems} />
          </div>
        </Container>
      </Section>

      <CtaBand
        title={copy.cta.title}
        accent={copy.cta.accent}
        body={copy.cta.body}
        ctaLabel={t('ctaButton')}
        ctaHref={href(localeTyped, pagePaths.contact)}
      />
    </>
  );
}
