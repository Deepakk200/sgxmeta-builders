// The seven program phases (Blueprint §2.6). This TYPE is architecture and is safe to
// declare now; the phase MACHINE (dates, getProgramPhase) is E05 and reads its dates
// from configuration — no business dates are hardcoded here or in the type.
export type ProgramPhase =
  | 'announced'
  | 'open'
  | 'closing_soon'
  | 'closed'
  | 'in_review'
  | 'cohort_active'
  | 'complete';
