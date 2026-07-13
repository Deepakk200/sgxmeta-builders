# sgxmeta-builders

Marketing and application site for the SGXMeta Builders program. Next.js 15 App Router,
TypeScript (strict), Tailwind, pnpm. The architecture is frozen — see `docs/architecture.md`
and `docs/adr/0001-frozen-architecture.md`.

## Getting started

```bash
pnpm install
pnpm dev        # http://localhost:3000
pnpm build      # production build
pnpm typecheck  # tsc --noEmit
pnpm lint       # eslint
pnpm lint:css   # stylelint
```

Requires Node 24 (see `.nvmrc`) and pnpm 9.15.

## Performance baseline

The E01 framework baseline, measured with `next build` (Next.js 15.5.20) when the app rendered
only the word "Hello":

| Route | First Load JS          |
|-------|------------------------|
| `/`   | **103 kB** (102 kB shared) |

**Every future performance budget is a delta against this baseline (§12.1).** New code that grows
First Load JS must justify the increase — 103 kB is the zero point, tracked in `docs/STATE.md`.

## Guardrails

Enforced in CI and at pre-commit: strict TypeScript (+ `noUncheckedIndexedAccess`, no `any`,
no `@ts-ignore`), layered import boundaries (ui → components → features, downward only, no
cross-feature), `jsx-a11y` as error, route literals banned outside `config/`, full `framer-motion`
and Lucide/icon barrels banned, stylelint token discipline (no box-shadow, no raw hex, no large
radii), Conventional Commits, and Sentry with PII scrubbing. Full checklist in `docs/STATE.md`.

## Structure

See `docs/architecture.md` (frozen). Features are vertical slices under `features/`; routes are
registered in `config/routes.ts`; the program phase machine lives in `config/program.ts`.