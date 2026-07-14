import type { RouteDefinition } from '@/types/routes';
import { site } from './site';
import { buildMetadata } from '@/lib/seo/metadata';

// THE ROUTE REGISTRY (Blueprint §3.4) — the single source of truth for navigation,
// breadcrumbs, metadata, sitemap, robots, and BreadcrumbList JSON-LD. Nothing else may
// hardcode a route; route string literals live ONLY in this file (§3.4 lint boundary).
export const routes = {
  '/': {
    label: 'Home',
    title: 'Home',
    class: 'editorial',
    rail: false,
    inPrimaryNav: false,
    inFooterNav: false,
    breadcrumbTrail: [],
    sitemap: { include: true, priority: 1, changeFrequency: 'weekly' },
    robots: { index: true, follow: true },
    og: { variant: 'home' },
  },
  '/program': {
    label: 'Program',
    title: 'Program',
    class: 'editorial',
    rail: true,
    inPrimaryNav: true,
    inFooterNav: false,
    breadcrumbTrail: ['/'],
    sitemap: { include: true, priority: 0.9, changeFrequency: 'weekly' },
    robots: { index: true, follow: true },
    og: { variant: 'program' },
  },
  '/apply': {
    label: 'Apply',
    title: 'Apply',
    class: 'transactional',
    rail: false,
    inPrimaryNav: true,
    inFooterNav: false,
    breadcrumbTrail: ['/'],
    phaseGuard: ['open', 'closing_soon'],
    sitemap: { include: true, priority: 0.9, changeFrequency: 'weekly' },
    robots: { index: true, follow: true },
    og: { variant: 'apply' },
  },
  '/apply/submitted': {
    label: 'Application received',
    title: 'Application received',
    class: 'minimal',
    rail: false,
    inPrimaryNav: false,
    inFooterNav: false,
    breadcrumbTrail: ['/', '/apply'],
    sitemap: { include: false, priority: 0, changeFrequency: 'never' },
    robots: { index: false, follow: false },
    og: { variant: 'minimal' },
  },
  '/faq': {
    label: 'FAQ',
    title: 'FAQ',
    class: 'reference',
    rail: true,
    inPrimaryNav: true,
    inFooterNav: false,
    breadcrumbTrail: ['/'],
    sitemap: { include: true, priority: 0.7, changeFrequency: 'monthly' },
    robots: { index: true, follow: true },
    og: { variant: 'reference' },
  },
  '/privacy': {
    label: 'Privacy',
    title: 'Privacy',
    class: 'reference',
    rail: true,
    inPrimaryNav: false,
    inFooterNav: true,
    breadcrumbTrail: ['/'],
    sitemap: { include: true, priority: 0.3, changeFrequency: 'yearly' },
    robots: { index: true, follow: true },
    og: { variant: 'reference' },
  },
  '/terms': {
    label: 'Terms',
    title: 'Terms',
    class: 'reference',
    rail: true,
    inPrimaryNav: false,
    inFooterNav: true,
    breadcrumbTrail: ['/'],
    sitemap: { include: true, priority: 0.3, changeFrequency: 'yearly' },
    robots: { index: true, follow: true },
    og: { variant: 'reference' },
  },
  '/404': {
    label: 'Not found',
    title: 'Not found',
    class: 'minimal',
    rail: false,
    inPrimaryNav: false,
    inFooterNav: false,
    breadcrumbTrail: ['/'],
    sitemap: { include: false, priority: 0, changeFrequency: 'never' },
    robots: { index: false, follow: false },
    og: { variant: 'minimal' },
  },
} as const satisfies Record<string, RouteDefinition>;

// RoutePath DERIVED from the registry keys (§3.4): a wrong path is a compile error.
export type RoutePath = keyof typeof routes;

// Ordered nav derivations (§3.3) — reused by the header, footer, and mobile menu (E08).
export const PRIMARY_NAV = (Object.keys(routes) as RoutePath[]).filter(
  (p) => routes[p].inPrimaryNav,
);
export const FOOTER_NAV = (Object.keys(routes) as RoutePath[]).filter(
  (p) => routes[p].inFooterNav,
);

// Paths used by the middleware phase guard (§2.6). Route literals live in config/ only;
// the RoutePath annotation makes a typo a compile error.
export const APPLY_PATH: RoutePath = '/apply';
export const PROGRAM_PATH: RoutePath = '/program';
export const FAQ_PATH: RoutePath = '/faq';

// robots disallow list (§11.4). Route literals belong in config/.
export const ROBOTS_DISALLOW = ['/api/', '/apply/submitted'] as const;

// Per-route generateMetadata (§11.1). Page files re-export these BY NAME, so no route
// literal ever leaves config/. buildMetadata is param-based (no import cycle).
export const generateMetadataFor = {
  home: () => buildMetadata('/', routes['/'], site.name),
  program: () => buildMetadata('/program', routes['/program'], site.name),
  apply: () => buildMetadata('/apply', routes['/apply'], site.name),
  applySubmitted: () => buildMetadata('/apply/submitted', routes['/apply/submitted'], site.name),
  faq: () => buildMetadata('/faq', routes['/faq'], site.name),
  privacy: () => buildMetadata('/privacy', routes['/privacy'], site.name),
  terms: () => buildMetadata('/terms', routes['/terms'], site.name),
} as const;

// Compile-time guarantees (§3.4). A wrong path is a type error, not a runtime 404.
type _RejectsTypos = '/programme' extends RoutePath ? never : true;
const _routePathTypoGuard: _RejectsTypos = true;
void _routePathTypoGuard;

// Every breadcrumb entry must be a real RoutePath (a typo fails typecheck here).
const _breadcrumbGuard: readonly RoutePath[] = (Object.keys(routes) as RoutePath[]).flatMap(
  (p) => [...routes[p].breadcrumbTrail],
);
void _breadcrumbGuard;
