import type { MetadataRoute } from 'next';
import { site } from '@/config/site';
import { ROBOTS_DISALLOW } from '@/config/routes';

// Generated from config (§11.4). The disallow list lives in config/routes.ts.
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: '*', allow: '/', disallow: [...ROBOTS_DISALLOW] },
    sitemap: new URL('/sitemap.xml', site.url).toString(),
    host: site.url,
  };
}
