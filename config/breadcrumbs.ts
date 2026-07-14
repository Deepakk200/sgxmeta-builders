// The ONE route → breadcrumb-trail map (§3.4: route literals live in config/). Adding a page's
// breadcrumb means adding one entry here — no pathname string-splitting; crumbs carry real titles.
// The homepage has none. `href: null` is a non-linking crumb: the last crumb (the current page) and
// the "Legal" category (no /legal page exists) both render as plain text, not dead links.
export type Crumb = { label: string; href: string | null };

// Keyed by page NAME, not route path — so a page reads its trail (`BREADCRUMBS.program`) without a
// hardcoded route literal (§3.4 forbids those outside config). The only href here is '/' (home).
export const BREADCRUMBS = {
  program: [{ label: 'Sagnex', href: '/' }, { label: 'Program', href: null }],
  apply: [{ label: 'Sagnex', href: '/' }, { label: 'Apply', href: null }],
  faq: [{ label: 'Sagnex', href: '/' }, { label: 'FAQ', href: null }],
  privacy: [{ label: 'Sagnex', href: '/' }, { label: 'Legal', href: null }, { label: 'Privacy', href: null }],
  terms: [{ label: 'Sagnex', href: '/' }, { label: 'Legal', href: null }, { label: 'Terms', href: null }],
  notFound: [{ label: 'Sagnex', href: '/' }, { label: 'Not found', href: null }],
} satisfies Record<string, Crumb[]>;
