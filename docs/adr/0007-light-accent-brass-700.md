# ADR-0007 — Light-theme `--accent` is brass-700, not brass-600

- **Status:** Accepted (owner-approved, 2026-07-14)
- **Milestone:** E02
- **Scope:** the light theme only; dark theme is unchanged.

## Context
Blueprint §8.1 sets the light-theme `--accent` to `brass-600`. E02's contrast gate
(`scripts/check-contrast.mjs`, mandated by §8.1 / C-6) computes `--accent`
(brass-600) on the base `--surface` (ink-050, warm paper) at **4.37:1** — below
WCAG 2.2 AA (4.5:1) for normal-size text. §10.5 uses `--accent` as the active
nav-link *text* colour, and that text sits on `--surface`, so the 4.5 floor applies.
It passes on `--surface-raised` (white, 4.70:1) but fails on the warm-paper surface.

This is precisely the failure mode the Blueprint's own M-2 correction describes: an
aesthetic colour value quietly overruling a contrast calculation. The gate caught it.

## Decision
Set light-theme `--accent` to `brass-700` (`oklch(47% 0.07 78deg)`). On `--surface`
it computes **6.41:1** (clears AA, and AAA for large text). brass-700 is already the
light `--focus-ring`, so the "brass foil" role uses a single value in light mode.
No Tier-1 primitive was altered — only the light `--accent` semantic mapping.

## Consequences
- Light-mode links/accents are slightly darker and less vivid — an acceptable trade
  for AA-clean text, and consistent with "brass is stamped, not glowing" (§14.2).
- `docs/architecture.md` §8.1 still records brass-600 (it is frozen). This ADR is the
  amendment of record; `docs/STATE.md` lists it under *Known deviations from architecture*.
- The gate keeps its correct WCAG thresholds; nothing was weakened to force a pass.
