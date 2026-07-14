import type { ReactNode } from 'react';

// Eyebrow (§ Type, CLAUDE.md) — Geist Mono, 11px, uppercase, 0.14em tracking, --slate, preceded
// by a 16px --copper hairline rule. Copper is a hairline accent ONLY. No decorative numbering
// (Constitution): the `ordinal` prop is retained but ignored so legacy callers still compile.
export function Eyebrow({
  className = '',
  children,
}: {
  /** Legacy E07 prop — ignored (no decorative numbering outside the index spine / Journey). */
  ordinal?: string;
  className?: string;
  children: ReactNode;
}) {
  return (
    <p className={`flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.14em] text-slate ${className}`}>
      <span aria-hidden="true" className="h-px w-4 shrink-0 bg-copper" />
      {children}
    </p>
  );
}
