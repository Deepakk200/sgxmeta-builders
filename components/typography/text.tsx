import type { ElementType, ReactNode } from 'react';

// Body text (§8.2). `as` lets it be a <p>, <span>, <div>, etc. without changing the voice.
export function Text({
  as: Tag = 'p',
  className = '',
  children,
}: {
  as?: ElementType;
  className?: string;
  children: ReactNode;
}) {
  return <Tag className={`type-body ${className}`}>{children}</Tag>;
}
