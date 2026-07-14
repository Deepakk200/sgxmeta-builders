import type { ReactNode } from 'react';

// Responsive grid (§6.2, §9.2). Collapses to one column on mobile; `cols` is the desktop count.
const COLS = {
  2: 'md:grid-cols-2',
  3: 'md:grid-cols-2 lg:grid-cols-3',
} as const;

export function Grid({
  cols = 3,
  className = '',
  children,
}: {
  cols?: 2 | 3;
  className?: string;
  children: ReactNode;
}) {
  return <div className={`grid grid-cols-1 gap-8 ${COLS[cols]} ${className}`}>{children}</div>;
}
