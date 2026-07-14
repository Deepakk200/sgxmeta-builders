# ADR-0008 — Dynamic rendering supersedes §12.7 static caching + phase cron

- **Status:** Accepted (2026-07-14)
- **Milestone:** E05
- **Refs:** §12.7, §13.1, §2.6, ADR-0002

## Context
§12.7 specifies `/`, `/program`, `/faq` as static (`revalidate: 300`) plus a cron that purges
at each phase boundary, so phase-dependent content stays correct. But the strict, nonce-based
CSP mandated by §13.1 (implemented E03, ADR-0002) makes every route render **dynamically** in
Next 15 App Router — a per-request nonce cannot be baked into a static page. The two frozen
requirements conflict; §13.1 (security, non-negotiable) wins.

## Decision
Routes render dynamically (per request), so phase-dependent content is **always fresh** —
`getProgramPhase(config, now)` runs on every request. §12.7's `revalidate: 300` window and the
phase-boundary cron are therefore unnecessary and are **not** implemented (no `revalidate`
exports, no `app/api/revalidate-phase`, no `vercel.json` cron). The `/apply` phase guard runs in
**middleware at the edge, before any render** (Invariant 3) — exactly where §12.7 wanted it.

## Consequences
- Simpler, and phase transitions are **exact** (no ≤5-minute window) — better than the spec target.
- Trade: the "static" routes are tiny dynamic RSC rather than CDN-static. The real launch-spike
  load is on the `/apply` action + `/api/otp` (§12.8), so this is acceptable. If profiling at the
  E19 gate shows these routes need CDN caching, the path is the ADR-0002 cookie-theme fallback
  (drop the nonce → static).
- Recorded as a known deviation from §12.7's specific caching mechanism; its GOAL
  (phase-correctness) is exceeded.

## Minor, deferred to content/product
§2.6 lists `closed` and `in_review` both triggering at `closesAt`; they differ only in copy/CTA
(deferred). `getProgramPhase` maps `[closesAt, cohortStartsAt)` → `in_review`. The `closed` copy
variant is refined once the review timeline + copy are provided.
