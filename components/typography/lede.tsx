import type { ReactNode } from 'react';

// Lede — the 52ch intro line (§8.2).
export function Lede({ className = '', children }: { className?: string; children: ReactNode }) {
  return <p className={`type-lede text-secondary ${className}`}>{children}</p>;
}
