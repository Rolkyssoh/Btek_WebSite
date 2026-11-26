import { getTranslations } from 'next-intl/server';
import { getCollection } from '@/content';
import type { Locale } from '@/content/schema';
import { buildAlternateMap } from '@/lib/route-map';
import { collectionPath, entryPath } from '@/lib/paths';
import { href as localizedHref, pagePaths } from '@/lib/page-paths';
import { HeaderClient, type NavItem } from './header-client';

/**
 * En-tête du site — CDC §03 : header sticky, logo, expertises, secteurs,
 * réalisations, à propos, sélecteur FR/EN, thème et CTA Contact ; mega menus
 * sur desktop, menu accordéon accessible sur mobile.
 *
 * Tous les liens utilisent les chemins localisés (pas les chemins internes
 * réécrits par le middleware), pour éviter une redirection sur chaque clic.
 */
export async function SiteHeader({ locale }: { locale: Locale }) {
  const t = await getTranslations({ locale, namespace: 'nav' });
  const alternates = buildAlternateMap();

  const expertises = getCollection('expertises', locale);
  const secteurs = getCollection('secteurs', locale);
  const solutions = getCollection('solutions', locale);

  const items: NavItem[] = [
    {
      key: 'expertises',
      label: t('expertises'),
      href: localizedHref(locale, pagePaths.expertises),
      children: [
        ...expertises.map((entry) => ({
          href: entryPath(locale, 'expertises', entry.data.slug),
          label: entry.data.title,
          summary: entry.data.summary,
          icon: entry.data.icon,
        })),
        {
          href: localizedHref(locale, pagePaths.renfort),
          label: t('renfort'),
          summary: t('renfortSummary'),
          icon: 'users',
        },
      ],
      allHref: collectionPath(locale, 'expertises'),
      allLabel: t('allExpertises'),
    },
    {
      key: 'secteurs',
      label: t('secteurs'),
      href: localizedHref(locale, pagePaths.secteurs),
      children: secteurs.map((entry) => ({
        href: entryPath(locale, 'secteurs', entry.data.slug),
        label: entry.data.title,
        summary: entry.data.summary,
        icon: entry.data.icon,
      })),
      allHref: collectionPath(locale, 'secteurs'),
      allLabel: t('allSecteurs'),
    },
    {
      key: 'solutions',
      label: t('solutions'),
      href: localizedHref(locale, pagePaths.solutions),
      children: solutions.map((entry) => ({
        href: entryPath(locale, 'solutions', entry.data.slug),
        label: entry.data.title,
        summary: entry.data.summary,
        icon: 'sparkles',
      })),
      allHref: collectionPath(locale, 'solutions'),
      allLabel: t('allSolutions'),
    },
    {
      key: 'realisations',
      label: t('realisations'),
      href: localizedHref(locale, pagePaths.realisations),
    },
    {
      key: 'approche',
      label: t('approche'),
      href: localizedHref(locale, pagePaths.approche),
    },
    {
      key: 'apropos',
      label: t('apropos'),
      href: localizedHref(locale, pagePaths.apropos),
    },
  ];

  return (
    <HeaderClient
      locale={locale}
      items={items}
      alternates={alternates}
      labels={{
        navigation: t('label'),
        cta: t('cta'),
        contact: t('contact'),
        insights: t('insights'),
        renfort: t('renfort'),
        allLinks: t('menuDescription'),
      }}
      contactHref={localizedHref(locale, pagePaths.contact)}
      insightsHref={localizedHref(locale, pagePaths.insights)}
      renfortHref={localizedHref(locale, pagePaths.renfort)}
    />
  );
}
