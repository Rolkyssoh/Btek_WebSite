import { getTranslations } from 'next-intl/server';
import Link from 'next/link';
import { Mail, Phone, MapPin, ArrowUpRight } from 'lucide-react';
import { LinkedInIcon, YouTubeIcon, XSocialIcon } from '@/components/ui/social-icons';
import { getCollection } from '@/content';
import type { Locale } from '@/content/schema';
import { Logo } from '@/components/brand/logo';
import { DemoNotice } from '@/components/ui/demo-badge';
import { collectionPath, entryPath } from '@/lib/paths';
import { href as localizedHref, pagePaths } from '@/lib/page-paths';

/**
 * Pied de page — CDC §03 : liens, contacts vérifiés, réseaux, pages légales.
 * Les coordonnées affichées sont des coordonnées de démonstration (CDC §18).
 */
export async function SiteFooter({ locale }: { locale: Locale }) {
  const t = await getTranslations({ locale, namespace: 'footer' });
  const tNav = await getTranslations({ locale, namespace: 'nav' });
  const year = new Date().getFullYear();


  const expertises = getCollection('expertises', locale).slice(0, 4);
  const secteurs = getCollection('secteurs', locale).slice(0, 5);
  const solutions = getCollection('solutions', locale).slice(0, 4);

  return (
    <footer className="band-night relative overflow-hidden">
      <div className="container-page relative pb-8 pt-14">
        <div className="grid gap-10 lg:grid-cols-[1.25fr_0.9fr_0.9fr_0.9fr_1.05fr]">
          <div>
            <Link href={localizedHref(locale, pagePaths.home)} aria-label="Af-consulting" className="inline-flex">
              <Logo variant="mono-light" />
            </Link>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-white/60">{t('about')}</p>
            <div className="mt-5 flex items-center gap-2">
              <SocialLink href="https://www.linkedin.com" label="LinkedIn">
                <LinkedInIcon className="size-4" />
              </SocialLink>
              <SocialLink href="https://www.youtube.com" label="YouTube">
                <YouTubeIcon className="size-4" />
              </SocialLink>
              <SocialLink href="https://x.com" label="X">
                <XSocialIcon className="size-4" />
              </SocialLink>
            </div>
            <div className="mt-5 flex flex-wrap gap-x-5 gap-y-1 text-sm">
              <Link
                href={localizedHref(locale, pagePaths.approche)}
                className="text-white/70 transition-colors hover:text-white"
              >
                {tNav('approche')}
              </Link>
              <Link
                href={localizedHref(locale, pagePaths.apropos)}
                className="text-white/70 transition-colors hover:text-white"
              >
                {tNav('apropos')}
              </Link>
            </div>
          </div>

          <FooterColumn
            title={t('expertiseTitle')}
            links={[
              ...expertises.map((entry) => ({
                label: entry.data.title,
                href: entryPath(locale, 'expertises', entry.data.slug),
              })),
              { label: tNav('renfort'), href: localizedHref(locale, pagePaths.renfort) },
            ]}
            allLabel={t('links.realisations')}
            allHref={collectionPath(locale, 'expertises')}
          />

          <FooterColumn
            title={t('secteurTitle')}
            links={secteurs.map((entry) => ({
              label: entry.data.title,
              href: entryPath(locale, 'secteurs', entry.data.slug),
            }))}
          />

          <FooterColumn
            title={t('solutionTitle')}
            links={solutions.map((entry) => ({
              label: entry.data.title,
              href: entryPath(locale, 'solutions', entry.data.slug),
            }))}
          />

          <div>
            <h2 className="text-xs font-semibold uppercase tracking-[0.14em] text-white/70">
              {t('contactTitle')}
            </h2>
            <ul className="mt-4 space-y-3 text-sm text-white/70">
              <li className="flex items-start gap-2.5">
                <Mail className="mt-0.5 size-4 shrink-0 text-gold" aria-hidden="true" />
                <a className="transition-colors hover:text-white" href="mailto:contact@af-consulting.com">
                  contact@af-consulting.com
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <Phone className="mt-0.5 size-4 shrink-0 text-gold" aria-hidden="true" />
                <a className="transition-colors hover:text-white" href="tel:+2252722000000">
                  +225 27 22 00 00 00
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 size-4 shrink-0 text-gold" aria-hidden="true" />
                <span>
                  Abidjan, Côte d&apos;Ivoire
                  <span className="mt-0.5 block text-xs text-white/70">
                    {t('verifiedNote')}
                  </span>
                </span>
              </li>
            </ul>
            <Link
              href={localizedHref(locale, pagePaths.contact)}
              className="link-arrow mt-5 text-sm text-gold-bright hover:text-white"
            >
              {t('contactTitle')}
              <ArrowUpRight className="size-4" aria-hidden="true" />
            </Link>
          </div>
        </div>

        <div className="mt-10 border-t border-night-line pt-6">
          <div className="flex flex-col gap-4 xl:flex-row xl:items-center xl:justify-between">
            <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-white/55">
              <span>{t('copyright', { year })}</span>
              <Link href={localizedHref(locale, pagePaths.mentionsLegales)} className="transition-colors hover:text-white">
                {t('links.legalNotice')}
              </Link>
              <Link href={localizedHref(locale, pagePaths.confidentialite)} className="transition-colors hover:text-white">
                {t('links.privacy')}
              </Link>
              <span className="text-white/70">{t('links.cookies')}</span>
            </div>
            <p className="max-w-xl text-xs leading-relaxed text-white/70">
              {t('verifiedNote')}
            </p>
          </div>
          <DemoNotice className="mt-3 max-w-3xl" />
        </div>
      </div>
      <div
        className="h-1.5 w-full bg-[repeating-linear-gradient(135deg,#d4a853_0,#d4a853_14px,#17153f_14px,#17153f_28px)] opacity-80"
        aria-hidden="true"
      />
    </footer>
  );
}

function FooterColumn({
  title,
  links,
  allLabel,
  allHref,
}: {
  title: string;
  links: { label: string; href: string }[];
  allLabel?: string;
  allHref?: string;
}) {
  return (
    <div>
      <h2 className="text-xs font-semibold uppercase tracking-[0.14em] text-white/70">{title}</h2>
      <ul className="mt-4 space-y-2.5 text-sm">
        {links.map((link) => (
          <li key={link.href}>
            <Link href={link.href} className="text-white/70 transition-colors hover:text-white">
              {link.label}
            </Link>
          </li>
        ))}
        {allLabel && allHref ? (
          <li>
            <Link href={allHref} className="text-gold-bright/90 transition-colors hover:text-white">
              {allLabel}
            </Link>
          </li>
        ) : null}
      </ul>
    </div>
  );
}

function SocialLink({
  href,
  label,
  children,
}: {
  href: string;
  label: string;
  children: React.ReactNode;
}) {
  return (
    <a
      href={href}
      aria-label={label}
      className="inline-flex size-9 items-center justify-center rounded-full border border-white/20 text-white/70 transition-colors hover:border-gold hover:text-gold-bright"
      target="_blank"
      rel="noopener noreferrer"
    >
      {children}
    </a>
  );
}
