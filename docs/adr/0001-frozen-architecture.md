# ADR-0001: The architecture is frozen

- Status: Accepted
- Date: 2026-07-13
- Milestone: E01 — Foundation & measured baseline (Blueprint §17 M1)

## Context
The repository structure and the guardrails that enforce it — layered boundaries,
the route registry, the phase machine, token discipline, and the First Load JS
budget — are defined in the Blueprint (docs/architecture.md). If the structure
drifts, every downstream milestone inherits the drift. The value of the
architecture is precisely that it does not move.

## Decision
The architecture described in docs/architecture.md is FROZEN. Changing it requires
a new ADR that supersedes this one. The frozen surface includes:

- the directory layout (vertical feature slices, the config registry, the lib seams);
- the dependency direction `ui -> components -> features`, downward only, with
  cross-feature imports banned;
- route literals living only in `config/routes.ts`;
- a single breakpoint definition in `constants/breakpoints.ts`;
- the First Load JS baseline as the reference for every future performance budget.

The E01 guardrails (tsconfig strict + noUncheckedIndexedAccess, eslint-plugin-boundaries,
jsx-a11y, no-restricted-imports/syntax, stylelint, husky + commitlint, GitHub Actions CI,
Sentry with PII scrubbing, CODEOWNERS) are the mechanical enforcement of this decision.

## Consequences
- Structural change is deliberate and reviewed, never incidental.
- New code fits an existing slot, or a superseding ADR is written first.
- CI fails closed: a violation of any frozen rule blocks merge.

## Note
docs/architecture.md currently holds the directory tree only. The full Blueprint v2
prose (the section numbers this ADR cites) is pending paste by the owner and will
replace the tree verbatim; doing so does not change this decision.