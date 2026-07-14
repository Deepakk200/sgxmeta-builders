import type { ReactNode } from 'react';
import { Container } from './container';
import { MarginRail } from './margin-rail';

// Reference class (§3.2): prose column (66ch measure), rail on. Used by /faq, /privacy,
// /terms. The measure is applied directly (the boundaries rule keeps components from
// importing sibling components across subfolders; pages compose freely).
export function ReferenceLayout({ rail, children }: { rail?: ReactNode; children: ReactNode }) {
  return (
    <Container width="content">
      <MarginRail rail={rail}>
        <div style={{ maxWidth: 'var(--measure-prose)' }}>{children}</div>
      </MarginRail>
    </Container>
  );
}
