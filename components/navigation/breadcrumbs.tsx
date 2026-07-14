import Link from 'next/link';
import { headers } from 'next/headers';

// Breadcrumbs (§6.1) — a single mono line beneath the nav, above the page header. Prop-driven from
// the config/breadcrumbs map (components don't import config, so the trail is passed in). The last
// crumb is --ink and not a link; a `href: null` crumb (the current page, or the "Legal" category)
// renders as plain --slate text — never a dead link. Also emits BreadcrumbList JSON-LD; the inline
// <script> carries the request nonce so it satisfies the strict CSP (ADR-0002). Server component.
type Crumb = { label: string; href: string | null };

export async function Breadcrumbs({ trail, baseUrl }: { trail: Crumb[]; baseUrl: string }) {
  const nonce = (await headers()).get('x-nonce') ?? undefined;

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: trail.map((c, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: c.label,
      ...(c.href ? { item: new URL(c.href, baseUrl).toString() } : {}),
    })),
  };

  return (
    <nav aria-label="Breadcrumb" className="mb-10">
      {/* nowrap keeps the trail on one line; at these lengths (≤3 short crumbs) it never overflows
          360px, so the left-truncation clip below is a safety net rather than a common path. */}
      <ol className="flex items-center gap-2 overflow-hidden whitespace-nowrap font-mono text-[11px] uppercase tracking-[0.14em]">
        {trail.map((c, i) => {
          const last = i === trail.length - 1;
          return (
            <li key={c.label} className="flex items-center gap-2">
              {i > 0 ? (
                <span aria-hidden="true" className="text-mist">
                  /
                </span>
              ) : null}
              {last ? (
                <span aria-current="page" className="text-ink">
                  {c.label}
                </span>
              ) : c.href ? (
                <Link href={c.href} className="text-slate transition-colors duration-150 hover:text-ultramarine">
                  {c.label}
                </Link>
              ) : (
                <span className="text-slate">{c.label}</span>
              )}
            </li>
          );
        })}
      </ol>
      <script type="application/ld+json" nonce={nonce} dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    </nav>
  );
}
