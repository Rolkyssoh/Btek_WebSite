import type { MetadataRoute } from 'next';
import { SITE_URL } from '@/lib/seo';

/** robots.txt — CDC §14. L'espace de gestion `/admin` n'est pas indexable. */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: [{ userAgent: '*', allow: '/', disallow: '/admin' }],
    sitemap: `${SITE_URL}/sitemap.xml`,
    host: SITE_URL,
  };
}
