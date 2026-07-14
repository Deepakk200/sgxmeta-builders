import type { ReactNode } from 'react';

// Prose column with the 66ch measure baked in (§8.2). Wraps long-form / MDX content.
export function Prose({ className = '', children }: { className?: string; children: ReactNode }) {
  return (
    <div className={className} style={{ maxWidth: 'var(--measure-prose)' }}>
      {children}
    </div>
  );
}
