import type { Metadata } from 'next';
import { getTranslations } from 'next-intl/server';
import type { Locale } from '@/content/schema';

/**
 * SEO — CDC §14 : métadonnées uniques, canonical, hreflang réciproque,
 * Open Graph, images de partage, JSON-LD selon le contenu réel.
 */

export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL ?? 'https://www.bantu-tek.com').replace(
  /\/$/,
  '',
);

const OG_IMAGE = '/images/og-default.png';

export type PageMetaInput = {
  locale: Locale;
  title: string;
  description: string;
  /** Chemins internes, sans préfixe de langue : { fr: '/expertises', en: '/expertises' }. */
  paths: { fr: string; en: string };
  image?: string;
  type?: 'website' | 'article';
  publishedTime?: string;
  noindex?: boolean;
};

export async function buildMetadata(input: PageMetaInput): Promise<Metadata> {
  const { locale, title, description, paths, image, type = 'website', publishedTime, noindex } =
    input;
  const t = await getTranslations({ locale, namespace: 'meta' });
  const home = locale === 'fr' ? '/fr' : '/en';

  const canonical = `${SITE_URL}${paths[locale] === '/' ? home : `/${locale}${paths[locale]}`}`;
  const fr = `${SITE_URL}/fr${paths.fr === '/' ? '' : paths.fr}`;
  const en = `${SITE_URL}/en${paths.en === '/' ? '' : paths.en}`;
  const ogImage = `${SITE_URL}${image ?? OG_IMAGE}`;

  return {
    metadataBase: new URL(SITE_URL),
    title,
    description,
    applicationName: t('siteName'),
    alternates: {
      canonical,
      languages: {
        'fr-MA': fr,
        'fr': fr,
        'en': en,
        'x-default': fr,
      },
    },
    robots: noindex
      ? { index: false, follow: false }
      : { index: true, follow: true, googleBot: { index: true, follow: true } },
    openGraph: {
      type,
      siteName: t('siteName'),
      title,
      description,
      url: canonical,
      locale: locale === 'fr' ? 'fr_FR' : 'en_US',
      alternateLocale: locale === 'fr' ? 'en_US' : 'fr_FR',
      images: [{ url: ogImage, width: 1200, height: 630, alt: title }],
      ...(publishedTime ? { publishedTime } : {}),
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [ogImage],
    },
  };
}

type JsonLd = Record<string, unknown>;

export function organizationJsonLd(name: string, description: string): JsonLd {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name,
    description,
    url: SITE_URL,
    logo: `${SITE_URL}/icon.svg`,
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'Imm7 Rue Moulay Rachid App 10 4 eme Etage, Hassan',
      addressLocality: 'Rabat',
      addressCountry: 'MA',
    },
    areaServed: ['MA', 'CI', 'SN', 'CM', 'FR'],
  };
}

export function websiteJsonLd(locale: Locale, name: string): JsonLd {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name,
    url: `${SITE_URL}/${locale}`,
    inLanguage: locale === 'fr' ? 'fr-FR' : 'en-US',
  };
}

export function breadcrumbJsonLd(
  items: { name: string; path: string }[],
  locale: Locale,
): JsonLd {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: `${SITE_URL}${item.path === '/' ? `/${locale}` : `/${locale}${item.path}`}`,
    })),
  };
}

export function articleJsonLd(input: {
  title: string;
  description: string;
  date: string;
  author: string;
  path: string;
  locale: Locale;
  image?: string;
}): JsonLd {
  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: input.title,
    description: input.description,
    datePublished: input.date,
    dateModified: input.date,
    author: { '@type': 'Organization', name: input.author },
    publisher: { '@type': 'Organization', name: 'BANTU-TEK' },
    mainEntityOfPage: `${SITE_URL}/${input.locale}${input.path}`,
    ...(input.image ? { image: `${SITE_URL}${input.image}` } : {}),
    inLanguage: input.locale === 'fr' ? 'fr-FR' : 'en-US',
  };
}

/** Série de blocs JSON-LD injectés dans le document. */
export function JsonLdScript({ data }: { data: JsonLd | JsonLd[] }) {
  const payload = Array.isArray(data) ? data : [data];
  return (
    <>
      {payload.map((item, index) => (
        <script
          key={index}
          type="application/ld+json"
          // Contenu généré côté serveur à partir de données maîtrisées.
          dangerouslySetInnerHTML={{ __html: JSON.stringify(item).replace(/</g, '\\u003c') }}
        />
      ))}
    </>
  );
}
