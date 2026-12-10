import type { MetadataRoute } from 'next';
import { caseStudies } from '@/content/case-studies';
import { env } from '@/lib/env';

/**
 * Served at `/sitemap.xml`, generated from the case study content rather than
 * hand-listed: adding a study to `content/case-studies.ts` publishes its URL
 * here too, so the two can never drift apart.
 *
 * The site is one page plus its case studies, so there is no index to list:
 * the home page is the index.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();

  return [
    { url: env.siteUrl, lastModified, changeFrequency: 'monthly', priority: 1 },
    ...caseStudies.map((study) => ({
      url: `${env.siteUrl}/work/${study.slug}`,
      lastModified,
      changeFrequency: 'yearly' as const,
      priority: 0.9,
    })),
  ];
}
