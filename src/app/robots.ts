import type { MetadataRoute } from 'next';
import { SITE_URL } from '@/lib/seo';

/** robots.txt — CDC §14. Aucune zone privée n'existe dans cette V1. */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: [{ userAgent: '*', allow: '/' }],
    sitemap: `${SITE_URL}/sitemap.xml`,
    host: SITE_URL,
  };
}
