import type { ReactNode } from 'react';
import { Container } from './container';

// Transactional class (§3.2): a single 560px column, reduced chrome, no rail. Nothing competes
// with the form (§5.4).
export function TransactionalLayout({ children }: { children: ReactNode }) {
  return (
    <Container width="prose">
      <div className="mx-auto" style={{ maxWidth: '560px' }}>
        {children}
      </div>
    </Container>
  );
}
