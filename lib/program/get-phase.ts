import type { ProgramPhase } from '@/types/program';
import type { ProgramConfig } from '@/config/program';

// The 72h "closing soon" window before the deadline (Blueprint §2.6).
export const CLOSING_SOON_MS = 72 * 60 * 60 * 1000;

// PURE (Blueprint §2.6): no Date.now() inside — `now` is an argument, which is what
// makes it testable at every boundary, including the millisecond either side.
export function getProgramPhase(config: ProgramConfig, now: Date): ProgramPhase {
  const t = now.getTime();
  const opens = config.opensAt.getTime();
  const closes = config.closesAt.getTime();
  const cohort = config.cohortStartsAt.getTime();
  const demo = config.demoDayAt.getTime();

  if (t < opens) return 'announced';
  if (t < closes - CLOSING_SOON_MS) return 'open';
  if (t < closes) return 'closing_soon';
  // §2.6 lists 'closed' and 'in_review' both at closesAt; they differ only in copy/CTA
  // (deferred). The post-deadline pre-cohort window is 'in_review' (see ADR-0008).
  if (t < cohort) return 'in_review';
  if (t < demo) return 'cohort_active';
  return 'complete';
}

// Phases in which /apply is reachable (§2.6). Everything else 308s to /program.
export const APPLY_OPEN_PHASES: readonly ProgramPhase[] = ['open', 'closing_soon'];

export function isApplyOpen(phase: ProgramPhase): boolean {
  return APPLY_OPEN_PHASES.includes(phase);
}
