import type { MetadataRoute } from 'next';
import { env } from '@/lib/env';

/**
 * Served at `/robots.txt`.
 *
 * Everything is crawlable: this site is entirely public, has no authenticated
 * area, and being found is the whole point of a portfolio.
 */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: '*',
      allow: '/',
    },
    sitemap: `${env.siteUrl}/sitemap.xml`,
  };
}
