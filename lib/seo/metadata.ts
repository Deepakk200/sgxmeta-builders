import type { Metadata } from 'next';
import type { RouteDefinition } from '@/types/routes';

// generateMetadata source (Blueprint §11.1). Param-based: it imports no config, so it
// holds no route literals and creates no import cycle. Titles are structural (page name
// + site name), under 60 chars. Descriptions come from the content layer (E06) and are
// finalised in E18 — none are invented here, so no meta description is emitted yet.
export function buildMetadata(
  path: string,
  route: Pick<RouteDefinition, 'title' | 'robots'>,
  siteName: string,
): Metadata {
  const title = path === '/' ? siteName : `${route.title} — ${siteName}`;
  return {
    title,
    alternates: { canonical: path },
    robots: { index: route.robots.index, follow: route.robots.follow },
    openGraph: { title, url: path, siteName, type: 'website' },
  };
}
