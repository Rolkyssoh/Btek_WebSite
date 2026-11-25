import type { Metadata, Viewport } from 'next';
import localFont from 'next/font/local';
import { notFound } from 'next/navigation';
import { hasLocale, NextIntlClientProvider } from 'next-intl';
import { getMessages, getTranslations, setRequestLocale } from 'next-intl/server';
import { routing } from '@/i18n/routing';
import { SiteHeader } from '@/components/layout/site-header';
import { SiteFooter } from '@/components/layout/site-footer';
import { JsonLdScript, organizationJsonLd, SITE_URL, websiteJsonLd } from '@/lib/seo';
import '@/app/globals.css';

const inter = localFont({
  src: [
    {
      path: '../../../node_modules/@fontsource-variable/inter/files/inter-latin-wght-normal.woff2',
      weight: '100 900',
      style: 'normal',
    },
    {
      path: '../../../node_modules/@fontsource-variable/inter/files/inter-latin-ext-wght-normal.woff2',
      weight: '100 900',
      style: 'normal',
    },
  ],
  variable: '--font-inter',
  display: 'swap',
  preload: true,
  fallback: ['ui-sans-serif', 'system-ui', 'sans-serif'],
});

const spaceGrotesk = localFont({
  src: [
    {
      path: '../../../node_modules/@fontsource-variable/space-grotesk/files/space-grotesk-latin-wght-normal.woff2',
      weight: '300 700',
      style: 'normal',
    },
    {
      path: '../../../node_modules/@fontsource-variable/space-grotesk/files/space-grotesk-latin-ext-wght-normal.woff2',
      weight: '300 700',
      style: 'normal',
    },
  ],
  variable: '--font-space',
  display: 'swap',
  preload: true,
  fallback: ['ui-sans-serif', 'system-ui', 'sans-serif'],
});

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#fbfafd' },
    { media: '(prefers-color-scheme: dark)', color: '#0f0e2b' },
  ],
  width: 'device-width',
  initialScale: 1,
  colorScheme: 'light dark',
};

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations('meta');
  return {
    metadataBase: new URL(SITE_URL),
    title: {
      default: `${t('siteName')} — Technology. Strategy. Impact.`,
      template: `%s | ${t('siteName')}`,
    },
    description: t('defaultDescription'),
    applicationName: t('siteName'),
    icons: {
      icon: [{ url: '/icon.svg', type: 'image/svg+xml' }],
      apple: [{ url: '/icon.svg' }],
    },
    formatDetection: { telephone: false, address: false },
  };
}

/** Pose le thème avant le premier rendu : aucun flash (CDC §08). */
const themeScript = `
(function () {
  try {
    var stored = localStorage.getItem('af-theme');
    var prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    var theme = stored === 'dark' || stored === 'light' ? stored : prefersDark ? 'dark' : 'light';
    document.documentElement.dataset.theme = theme;
  } catch (error) {
    document.documentElement.dataset.theme = 'light';
  }
})();
`;

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  setRequestLocale(locale);

  const messages = await getMessages();
  const t = await getTranslations({ locale, namespace: 'a11y' });
  const tMeta = await getTranslations({ locale, namespace: 'meta' });

  return (
    <html
      lang={locale}
      className={`${inter.variable} ${spaceGrotesk.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="min-h-screen bg-bg antialiased">
        <NextIntlClientProvider messages={messages}>
          <a
            href="#contenu"
            className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-lg focus:bg-brand focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
          >
            {t('skipToContent')}
          </a>
          <SiteHeader locale={locale} />
          <main id="contenu" className="min-h-[40vh]">
            {children}
          </main>
          <SiteFooter locale={locale} />
        </NextIntlClientProvider>
        <JsonLdScript
          data={[
            organizationJsonLd(tMeta('siteName'), tMeta('defaultDescription')),
            websiteJsonLd(locale, tMeta('siteName')),
          ]}
        />
      </body>
    </html>
  );
}
