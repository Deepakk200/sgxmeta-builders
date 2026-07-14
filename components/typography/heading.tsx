import type { ReactNode } from 'react';

// Heading (§6.5): `as` (the semantic element) is DECOUPLED from `level` (the visual size),
// so design pressure can never corrupt the document outline.
type As = 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6';
type Level = 1 | 2 | 3;

const LEVEL_CLASS: Record<Level, string> = {
  1: 'type-display-1',
  2: 'type-display-2',
  3: 'type-display-3',
};

export function Heading({
  as: Tag = 'h2',
  level = 2,
  id,
  className = '',
  children,
}: {
  as?: As;
  level?: Level;
  id?: string;
  className?: string;
  children: ReactNode;
}) {
  return (
    <Tag id={id} className={`${LEVEL_CLASS[level]} ${className}`}>
      {children}
    </Tag>
  );
}
