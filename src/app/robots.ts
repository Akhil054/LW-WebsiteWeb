import type { MetadataRoute } from 'next';
import { SITE } from '@/config/site';
import { absoluteUrl } from '@/utils/seo';

const robots = (): MetadataRoute.Robots => ({
  rules: [{ userAgent: '*', allow: '/' }],
  sitemap: absoluteUrl('/sitemap.xml'),
  host: SITE.url,
});

export default robots;
