import type { ElementType, ReactNode } from 'react';

// Utility mono voice (§8.2) — eyebrows, ordinals, dates, breadcrumbs, annotations.
export function Mono({
  as: Tag = 'span',
  className = '',
  children,
}: {
  as?: ElementType;
  className?: string;
  children: ReactNode;
}) {
  return <Tag className={`type-mono ${className}`}>{children}</Tag>;
}
