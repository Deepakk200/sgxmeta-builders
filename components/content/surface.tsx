import type { ReactNode } from 'react';

// Surface — the ONLY bordered container (§6.4, N-7). There is NO Card and never will be.
// Permitted in exactly three places: the draft notice (E15), the error state (E10), the
// Terms summary (E10). The lint allowlist to those paths lands with the first consumer (E10).
// No shadow, no glow — a hairline on --surface-raised.
export function Surface({ className = '', children }: { className?: string; children: ReactNode }) {
  return (
    <div className={`rounded border border-strong bg-surface-raised p-6 ${className}`}>{children}</div>
  );
}
