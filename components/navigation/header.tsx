import Link from 'next/link';
import type { ReactNode } from 'react';
import { NavLink } from './nav-link';
import { MobileMenu } from './mobile-menu';

// Header (§4.1) — a Server Component that renders client islands (NavLink, MobileMenu), NOT a
// Client Component (§12.2). STATIC, 64px, no shadow. Exactly one button (Apply), always visible
// on mobile. Nav data + theme toggle are passed in by the root layout (the boundaries rule keeps
// components/ from importing config/ or components/ui/). Primary-button classes are inlined for
// the same reason (mirrors components/ui/button; see ADR-0003).
type Item = { href: string; label: string };

const PRIMARY_BUTTON =
  'inline-flex h-12 items-center justify-center rounded bg-accent-bg px-6 text-accent-contrast transition-colors duration-100 hover:opacity-90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus';

export function Header({
  wordmark,
  inlineNav,
  applyItem,
  menuItems,
  menuFooterItems,
  openLabel,
  closeLabel,
  themeToggle,
}: {
  wordmark: string;
  inlineNav: Item[];
  applyItem: Item;
  menuItems: Item[];
  menuFooterItems: Item[];
  openLabel: string;
  closeLabel: string;
  themeToggle: ReactNode;
}) {
  return (
    <header className="border-b border-hairline">
      <div className="mx-auto flex h-16 w-full max-w-wide items-center justify-between px-6 md:px-8">
        <Link href="/" className="type-mono text-primary">
          {wordmark}
        </Link>
        <div className="flex items-center gap-6">
          <nav aria-label="Primary" className="hidden items-center gap-6 md:flex">
            {inlineNav.map((i) => (
              <NavLink key={i.href} href={i.href} label={i.label} />
            ))}
          </nav>
          <Link href={applyItem.href} className={PRIMARY_BUTTON}>
            {applyItem.label}
          </Link>
          <MobileMenu
            items={menuItems}
            footerItems={menuFooterItems}
            openLabel={openLabel}
            closeLabel={closeLabel}
            menuTitle={openLabel}
            themeToggle={themeToggle}
          />
        </div>
      </div>
    </header>
  );
}
