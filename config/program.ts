import type { ProgramPhase } from '@/types/program';

// THE PHASE MACHINE config (Blueprint §2.6). Dates are UTC instants sourced from the
// environment (§20 weakness 2: env-overridable so a non-engineer can PR a deadline
// change; never derived from a database). The defaults are CLEARLY-MARKED PLACEHOLDERS
// in 2099 — the site sits in the 'announced' phase until real dates are set via env.
// No real business dates are invented here (owner sets PROGRAM_* in the environment).
export interface ProgramConfig {
  readonly opensAt: Date;
  readonly closesAt: Date;
  readonly cohortStartsAt: Date;
  readonly demoDayAt: Date;
}

// ProgramPhase is re-exported for convenience so consumers import the phase model
// from one place.
export type { ProgramPhase };

const PLACEHOLDER = {
  opensAt: '2099-01-01T00:00:00Z',
  closesAt: '2099-02-01T23:59:00Z',
  cohortStartsAt: '2099-03-01T00:00:00Z',
  demoDayAt: '2099-06-01T00:00:00Z',
} as const;

function instant(envKey: string, fallback: string): Date {
  const raw = process.env[envKey] ?? fallback;
  const date = new Date(raw);
  if (Number.isNaN(date.getTime())) {
    throw new Error(`Invalid program date for ${envKey}: "${raw}" (expected a UTC ISO instant)`);
  }
  return date;
}

export const programConfig: ProgramConfig = {
  opensAt: instant('PROGRAM_OPENS_AT', PLACEHOLDER.opensAt),
  closesAt: instant('PROGRAM_CLOSES_AT', PLACEHOLDER.closesAt),
  cohortStartsAt: instant('PROGRAM_COHORT_STARTS_AT', PLACEHOLDER.cohortStartsAt),
  demoDayAt: instant('PROGRAM_DEMO_DAY_AT', PLACEHOLDER.demoDayAt),
};

// Validate ordering at module load (§2.6: out-of-order dates fail the build).
if (
  !(
    programConfig.opensAt < programConfig.closesAt &&
    programConfig.closesAt < programConfig.cohortStartsAt &&
    programConfig.cohortStartsAt < programConfig.demoDayAt
  )
) {
  throw new Error(
    'Program dates must be strictly ordered: opensAt < closesAt < cohortStartsAt < demoDayAt',
  );
}
