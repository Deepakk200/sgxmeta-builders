// The hairline (§6.2) — a COMPONENT, not <hr className>, so the ~40 places it appears are
// identical. Decorative, so aria-hidden.
export function Rule({ className = '' }: { className?: string }) {
  return <div role="presentation" aria-hidden="true" className={`border-t border-hairline ${className}`} />;
}

// Hairline (§ Layout, CLAUDE.md) — a 1px --mist full-bleed rule. Same idea as Rule, named as
// the Constitution names it; uses a 1px background so it holds at any width and in dark UI.
export function Hairline({ className = '' }: { className?: string }) {
  return <div role="presentation" aria-hidden="true" className={`h-px w-full bg-mist ${className}`} />;
}
