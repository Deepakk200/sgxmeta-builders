# ADR-0002 — next-themes reconciled with the strict, nonce-based CSP

- **Status:** Accepted (2026-07-14)
- **Milestone:** E03
- **Refs:** Blueprint §13.1 ("the one that will hurt"), §8.1, §12.7

## Context
§13.1 mandates a strict, nonce-based CSP: `script-src` carries a per-request nonce
with `strict-dynamic` and **no `unsafe-inline`**. next-themes injects an inline
anti-FOUC `<script>` that sets the theme before paint; under this CSP that script is
blocked unless it is authorised.

## Decision
1. `middleware.ts` mints a per-request nonce (Web Crypto `getRandomValues` + base64,
   edge-safe), sets the full §13.1 header set, and exposes the nonce to the app via an
   `x-nonce` request header.
2. The root layout reads `x-nonce` via `next/headers` and threads it into
   `<ThemeProvider nonce={nonce}>`. next-themes stamps that nonce on its inline script,
   so it is authorised without `unsafe-inline`. Theme toggles with **no flash and no
   `unsafe-inline`, simultaneously** — the E03 acceptance criterion.
3. `style-src` keeps `'unsafe-inline'` (style nonces are impractical and next-themes'
   `disableTransitionOnChange` emits an inline `<style>`); §13.1 bans `unsafe-inline`
   for **scripts**, which is honoured.
4. Development adds `'unsafe-eval'` to `script-src` so React Fast Refresh works;
   production is strict.

## Documented fallback
If nonce threading ever regresses, switch to a **cookie-based, server-rendered theme
class**: read a `theme` cookie in the layout, render `<html data-theme=…>`, and disable
next-themes' injected script. That removes the inline script entirely and the CSP needs
no script exception for theming.

## Consequence to reconcile at E05 (§12.7 caching)
A per-request nonce opts routes into **dynamic rendering** in Next 15 App Router — this
is inherent to nonce-based CSP, not specific to next-themes. §12.7's per-route
`revalidate` static caching is therefore **not yet reconciled**; that is E05's job, which
owns caching. E05 must choose between: (a) keep the nonce CSP + dynamic rendering (pages
stay tiny RSC payloads at the edge), or (b) adopt the cookie fallback + a hash-based CSP
to preserve static generation. **Flagged in STATE.md → this is an open reconciliation,
not a silent decision.**
