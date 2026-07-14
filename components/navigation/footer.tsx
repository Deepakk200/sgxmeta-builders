import Link from 'next/link';

// Structural shape of the nav passed in (mirrors config/footer; components don't import config).
type FooterColumn = { heading: string; links: { label: string; href: string | null }[] };

// Footer (§09) — shared across every page. SERVER component, ZERO client JS: the closer + CTA, a
// 4-column link grid, and a baseline bar. Route hrefs come from config/footer (§3.4, prop-driven);
// brand + legal copy is set here. Link hover (ultramarine + a copper underline drawn from the left)
// is pure CSS. No newsletter, no social icons.

const PRIMARY_BUTTON =
  'inline-flex h-12 shrink-0 items-center justify-center rounded bg-ultramarine px-6 text-paper transition duration-150 ease-manifest hover:-translate-y-px hover:[background-color:color-mix(in_srgb,var(--ultramarine)_94%,black)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus';

const FOOTER_LINK =
  'relative inline-block text-[15px] text-ink transition-colors duration-150 hover:text-ultramarine after:absolute after:inset-x-0 after:-bottom-0.5 after:h-px after:origin-left after:scale-x-0 after:bg-copper after:transition-transform after:duration-150 after:ease-manifest hover:after:scale-x-100';

export function Footer({ columns, ctaHref }: { columns: FooterColumn[]; ctaHref: string }) {
  return (
    <footer className="border-t border-mist">
      <div className="mx-auto w-full max-w-wide px-6 md:px-8">
        {/* Row 1 — the closer. */}
        <div className="flex flex-col gap-6 py-16 md:flex-row md:items-center md:justify-between">
          <p className="font-display text-[40px] leading-[1.05] text-ink">Have an idea? Bring it.</p>
          <Link href={ctaHref} className={PRIMARY_BUTTON}>
            Apply to build
          </Link>
        </div>

        {/* Row 2 — the link grid. */}
        <div className="grid grid-cols-1 gap-8 border-t border-mist py-14 md:grid-cols-2 lg:grid-cols-4">
          {columns.map((col) => (
            <nav key={col.heading} aria-label={col.heading}>
              <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-slate">{col.heading}</p>
              <ul className="mt-4 flex flex-col gap-2.5">
                {col.links.map((l) => (
                  <li key={l.label}>
                    {l.href ? (
                      <Link href={l.href} className={FOOTER_LINK}>
                        {l.label}
                      </Link>
                    ) : (
                      <span className="text-[15px] text-slate">{l.label}</span>
                    )}
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>

        {/* Row 3 — the baseline bar. */}
        <div className="flex flex-col items-center gap-4 border-t border-mist py-8 text-center md:flex-row md:justify-between md:text-left">
          <div className="flex items-baseline gap-2">
            <span className="font-display text-[20px] text-ink">Sagnex</span>
            <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-slate">SGXMeta</span>
          </div>
          <p className="text-[12px] text-slate">© 2026 Sagnex. All rights reserved.</p>
          <p className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.14em] text-slate">
            <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-ultramarine" />
            Builder Program · Open
          </p>
        </div>
      </div>
    </footer>
  );
}
