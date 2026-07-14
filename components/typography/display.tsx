import type { ElementType, ReactNode } from 'react';

// Display (§ Type, CLAUDE.md) — Instrument Serif, the ONLY face allowed to be large. size
// 1/2/3 = 96/64/40 (fluid down), tight leading (in the fontSize token), balanced wrap. Never
// for UI. `as` decouples the element from the visual size.
type Level = 1 | 2 | 3;
const SIZE: Record<Level, string> = { 1: 'text-d1', 2: 'text-d2', 3: 'text-d3' };

export function Display({
  as: Tag = 'h2',
  size = 2,
  id,
  tabIndex,
  className = '',
  children,
}: {
  as?: ElementType;
  size?: Level;
  id?: string;
  tabIndex?: number;
  className?: string;
  children: ReactNode;
}) {
  return (
    <Tag id={id} tabIndex={tabIndex} className={`font-display font-normal text-balance ${SIZE[size]} ${className}`}>
      {children}
    </Tag>
  );
}
