import type { ReactNode } from 'react';
import { Container } from './container';

// Minimal class (§3.2): centred statement, no rail, no nav links. Used by /404 and
// /apply/submitted.
export function MinimalLayout({ children }: { children: ReactNode }) {
  return (
    <Container width="prose">
      <div className="flex min-h-[60vh] flex-col items-center justify-center text-center">{children}</div>
    </Container>
  );
}
