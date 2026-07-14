import type { ProgramPhase } from '@/types/program';
import type { ReactNode } from 'react';

// PhaseAwareCta (Blueprint §16, §2.4, Invariant 7). Selects the caller-provided CTA for
// the current phase. The labels/links are CONTENT (E06), passed in — no copy here. A
// phase with no entry renders nothing (e.g. in_review has no CTA).
export function PhaseAwareCta({
  phase,
  ctas,
}: {
  phase: ProgramPhase;
  ctas: Partial<Record<ProgramPhase, ReactNode>>;
}) {
  return <>{ctas[phase] ?? null}</>;
}
