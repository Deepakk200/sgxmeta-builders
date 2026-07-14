import type { ReactNode } from 'react';

// External link (§6.3): adds rel and a visible AND accessible "opens in a new tab" indicator.
// The mark is inlined (E01's lint bans both lucide-react and @/icons imports; see ADR-0003).
export function ExternalLink({
  href,
  className = '',
  children,
}: {
  href: string;
  className?: string;
  children: ReactNode;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-flex items-center gap-1 text-accent underline underline-offset-2 ${className}`}
    >
      {children}
      <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth={1.5} aria-hidden="true">
        <path d="M7 17L17 7M9 7h8v8" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
      <span className="sr-only"> (opens in a new tab)</span>
    </a>
  );
}
