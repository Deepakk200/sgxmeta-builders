# Project State — sgxmeta-builders

> docs/PLAYBOOK.md is currently empty, so this file uses a structure defined here.
> Replace with the PLAYBOOK''s prescribed structure once the PLAYBOOK is provided.

Last updated: 2026-07-13

## Current milestone
E01 — Foundation & measured baseline (Blueprint §17 M1) — **complete**.

## Measured baseline — First Load JS
Framework baseline captured from `next build` (Next.js 15.5.20); the app renders only "Hello":

| Route          | Size  | First Load JS |
|----------------|-------|---------------|
| `/`            | 123 B | **103 kB**    |
| shared by all  | —     | 102 kB        |

**Every future performance budget is a delta against this baseline (§12.1 / C-3).**
The 103 kB is the zero point; a milestone that grows First Load JS must justify the delta.

## Guardrails installed (E01)
- [x] tsconfig: strict + noUncheckedIndexedAccess
- [x] eslint: no-explicit-any + ban-ts-comment (bans `any` and `@ts-ignore`)
- [x] eslint-plugin-boundaries: ui -> components -> features, downward only, no cross-feature (§6, §18.3)
- [x] eslint-plugin-jsx-a11y as error (§10.8)
- [x] no-restricted-imports: full framer-motion banned; Lucide / icon barrels banned (§8.7, §12.6)
- [x] no-restricted-syntax: route literals `^/(program|apply|faq|privacy|terms)` banned outside config/ (§3.4)
- [x] stylelint: box-shadow banned, raw hex banned outside token file, border-radius > 6px banned (§8.3)
- [x] husky + commitlint (Conventional Commits) + lint-staged
- [x] GitHub Actions CI: typecheck, eslint, stylelint, build + First Load JS PR comment (§12.6)
- [x] Sentry server + client, PII scrubbing on (§12.9)
- [x] constants/breakpoints.ts single source, imported by tailwind.config.ts (§9.1)
- [x] CODEOWNERS: content/legal/** requires a legal reviewer (§7)

## Verification
- typecheck / eslint / stylelint / build all green on the clean tree.
- Each guardrail proven by a deliberate violation that fails its check locally, then reverted
  (E01 proof run — chosen over GitHub Actions per owner decision; same commands CI runs).

## Toolchain (resolved)
Next 15.5.20 · React 19.2.7 · TypeScript 5.9.3 · ESLint 9.39.5 · eslint-plugin-boundaries 4.2.2 ·
stylelint 16.26.1 · tailwindcss 3.4.19 · @sentry/nextjs 8.55.2 · pnpm 9.15.0 · Node 24.16.

## Deferred / pending
- docs/architecture.md holds the directory tree; the full Blueprint v2 verbatim is pending owner paste.
- Design tokens (styles/tokens.css) land in E02 — globals.css is an empty shell.
- shadcn/ui, Framer Motion, RHF, Zod, fonts: later milestones (not installed).
- Reserved app routes (program, apply, faq, privacy, terms, api/otp) exist in the frozen tree but
  are not built yet; empty route files were removed so E01 ships only `/`.
- Husky hook install skipped during setup (HUSKY=0); it runs on a normal `pnpm install`.

## Next
E02 — design tokens.