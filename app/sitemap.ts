import type { MetadataRoute } from 'next';
import { routes, type RoutePath } from '@/config/routes';
import { site } from '@/config/site';
import { lastModified } from '@/lib/seo/last-modified';

// Generated from the Route Registry (§11.4). Only routes with sitemap.include ship;
// /apply/submitted and /404 are excluded. The source file is derived from the path (no
// per-route literals). lastModified comes from git, not new Date().
export default function sitemap(): MetadataRoute.Sitemap {
  return (Object.keys(routes) as RoutePath[])
    .filter((path) => routes[path].sitemap.include)
    .map((path) => {
      const def = routes[path];
      const source = path === '/' ? 'app/page.tsx' : `app${path}/page.tsx`;
      return {
        url: new URL(path, site.url).toString(),
        lastModified: lastModified(source),
        changeFrequency: def.sitemap.changeFrequency,
        priority: def.sitemap.priority,
      };
    });
}
