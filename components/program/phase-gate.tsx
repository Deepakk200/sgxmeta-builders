import type { ProgramPhase } from '@/types/program';
import type { ReactNode } from 'react';

// PhaseGate (Blueprint §16, Invariant 7). Renders its children only in the given phases.
// It carries NO copy — it gates content the caller provides.
export function PhaseGate({
  phase,
  in: activePhases,
  children,
}: {
  phase: ProgramPhase;
  in: readonly ProgramPhase[];
  children: ReactNode;
}) {
  return activePhases.includes(phase) ? <>{children}</> : null;
}
