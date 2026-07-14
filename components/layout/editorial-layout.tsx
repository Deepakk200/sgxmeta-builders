import type { ReactNode } from 'react';
import { Container } from './container';
import { MarginRail } from './margin-rail';

// Editorial class (§3.2): wide content column; the rail is a PROP (not a class). `/` uses no
// rail; `/program` passes one.
export function EditorialLayout({ rail, children }: { rail?: ReactNode; children: ReactNode }) {
  return (
    <Container width="content">
      <MarginRail rail={rail}>{children}</MarginRail>
    </Container>
  );
}
