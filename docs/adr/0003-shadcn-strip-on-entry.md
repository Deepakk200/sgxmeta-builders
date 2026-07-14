# ADR-0003 — shadcn/ui adopted as Radix behaviour only; stripped on entry

- **Status:** Accepted (2026-07-14) · **Milestone:** E08 · **Refs:** D-7, §4, §12.6

## Decision
We adopt Radix primitives (`@radix-ui/react-dialog`) for the MobileMenu — buying the focus trap,
Escape, scroll lock, and focus restoration — and **strip the visual layer on entry**: no
`rounded-lg`, `shadow-*`, `bg-card`, or `ring-*`. `components/ui/dialog.tsx` re-skins to our tokens
(a full-screen panel on a zero-chroma scrim). We did not run the shadcn CLI; the stripped wrappers
are hand-written, which is simpler and leaves nothing to strip after the fact.

## Icons (deviation forced by the immutable lint config)
E01's ESLint rule bans importing `lucide-react` itself (not just barrels) and `eslint.config.mjs`
is config-protected. Consistent with §12.6 / N-10 ("icons/ holds custom marks only"), we hand-draw
the few SVG marks in `icons/` and import them directly (`@/icons/menu`). `lucide-react` was
installed before this was discovered; it is **unused** and can be removed.

## Header stays a Server Component
The header is an RSC that renders client islands (NavLink, MobileMenu); it is not a Client
Component (§12.2, worth ~30 kB). Nav data is derived from the Route Registry in the root layout and
passed to Header/Footer as props — the `boundaries` rule keeps `components/` from importing
`config/` directly, so the composition happens at the `app/` layer.

## Client boundaries
NavLink (2/6) and MobileMenu (3/6) consume two of the six (§6.1). RouteAnnouncer is the separate
root-layout client component §6.1 lists and does not consume one of the six.
