import type { ReactNode } from 'react';

// Mono ordinal marker (§8.2), tabular so it never jitters. Earned only where content is a
// genuine sequence (§5.1).
export function Ordinal({ className = '', children }: { className?: string; children: ReactNode }) {
  return <span className={`type-mono tabular text-accent ${className}`}>{children}</span>;
}
