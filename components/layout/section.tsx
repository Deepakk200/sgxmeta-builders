import type { ElementType, ReactNode } from 'react';
import { Container } from './container';

// The ONLY component that sets vertical section rhythm (§ Layout, CLAUDE.md): 96px mobile /
// 160px desktop — never smaller; whitespace is the product. Wraps content in a Container
// (max-width + gutters) and renders an optional `eyebrow` NODE passed in (the boundaries rule
// keeps layout/ from importing typography/, so the page composes <Eyebrow>). A background set
// via `className` is full-bleed on the <section> — that is how the inverted Showcase works.
type Width = 'content' | 'shell' | 'prose' | 'full';

export function Section({
  as: Tag = 'section',
  id,
  labelledBy,
  width = 'content',
  eyebrow,
  className = '',
  children,
}: {
  as?: ElementType;
  id?: string;
  labelledBy?: string;
  width?: Width;
  /** Legacy E07 prop — ignored; rhythm is now fixed at 96/160 per the Constitution. */
  rhythm?: 'tight' | 'default' | 'loose';
  eyebrow?: ReactNode;
  className?: string;
  children: ReactNode;
}) {
  return (
    <Tag id={id} aria-labelledby={labelledBy} className={`py-24 md:py-40 ${className}`}>
      <Container width={width}>
        {eyebrow}
        {children}
      </Container>
    </Tag>
  );
}
