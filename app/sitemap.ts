import type { MetadataRoute } from 'next';
import { hccPath, hccs } from '@/lib/hcc';
import { servicePages } from '@/lib/services';
import { SITE_URL } from '@/lib/site';

export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  return ['/', ...servicePages.map((p) => `/${p.slug}/`), '/hcc-v28-codes/', '/what-is-hcc-coding/', '/careers/', ...hccs.map((h) => hccPath(h.n)), '/privacy/', '/terms/'].map((path) => ({ url: SITE_URL + path }));
}
