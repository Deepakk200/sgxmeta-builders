# SGXMeta Builder Program — Engineering Playbook v2

### Full Milestone Specifications for Claude Code

**Source of truth:** Architecture Blueprint **v2** (frozen). `docs/architecture.md`.
**This document adds no architecture.** It converts the approved blueprint into executable milestones. Where anything here appears to conflict with the Blueprint, **the Blueprint wins and this document is wrong.**
**Supersedes:** the milestone list in Engineering Playbook v1. The milestone IDs (E01–E20) are unchanged; every milestone is now specified in full.

---

## 0.1 One deviation from the requested milestone order — declared, not hidden

The requested ordering sketch builds the **homepage first** and the **legal pages last**.

**Blueprint §17 mandates the opposite:**

> *"The conventional order — homepage, then inner pages, then the form — is wrong. It front-loads the highest-opinion surface before the system exists to build it, which guarantees the homepage becomes a pile of bespoke one-offs that the rest of the site then imitates. Building `/privacy` first proves the system on a page nobody will argue about."*

The architecture is frozen and it wins. **`/privacy`, `/terms`, and `/404` ship at E10. `/program` ships at E12. `/` ships at E14.** The homepage's seven sections are one milestone, not seven, because by E14 every component it needs already exists — it is an assembly job.

## 0.2 Milestone map

| # | Milestone | Blueprint |
|---|---|---|
| **E00** | Architecture verification *(gate, no code)* | M0 |
| **E01** | Project initialisation, guardrails & measured baseline | M1 |
| **E02** | Design tokens, contrast gate, forced-colors | M2a |
| **E03** | Typography, fonts, theming, CSP nonce, `/dev/tokens` | M2b |
| **E04** | Route Registry | M3a |
| **E05** | Program Phase machine | M3b |
| **E06** | Content layer (MDX + TS + Zod + UI strings) | M3c |
| **E07** | Layout primitives & the four layout classes | M4 |
| **E08** | Navigation chrome | M5a |
| **E09** | Breadcrumbs & the margin rail | M5b |
| **E10** | `/privacy`, `/terms`, `/404` | M6 |
| **E11** | `/faq` | M7 |
| **E12** | `/program` | M8 |
| **E13** | The Field Manifest | M10a *(pulled forward — E14 depends on it)* |
| **E14** | `/` Landing — all seven sections | M9 |
| **E15** | `/apply` — form, validation, draft | M10b |
| **E16** | `/apply` — eligibility & OTP | M10c |
| **E17** | `/apply` — submission pipeline & `/apply/submitted` | M10d |
| **E18** | SEO & structured data | M11 |
| **E19** | Performance & accessibility gate | M12 + M13 |
| **E20** | Security, load, copy freeze & production audit | M14 + M15 + M16 |

---

## 0.3 The context mechanism

Claude Code has **no memory between milestones.** Four artifacts carry the context. Every milestone **reads them first and updates them last.**

| Artifact | Role | Written by |
|---|---|---|
| `docs/architecture.md` | Blueprint v2, verbatim. **Frozen. Never edited by a milestone.** | E01, once |
| `docs/PLAYBOOK.md` | This document. | E01, once |
| `docs/STATE.md` | **The living repository state.** The contract below. | **Every milestone** |
| `docs/adr/NNNN-*.md` | Decision records. | As needed |

### `docs/STATE.md` — the contract

Every milestone appends to it. Its shape is fixed:

```
# Repository State
Last updated: E{NN} — {title} — {PR link}

## Measured framework baseline        ← written once, at E01. Every budget is a delta against it.
## Completed milestones               ← id · date · PR · one-line outcome
## Client boundaries used             ← n of 6 (§6.1). A seventh requires an ADR.
## Routes                             ← path · class · rail · phaseGuard · cache strategy
## Design tokens                      ← tiers present · themes present · contrast table date
## Components                         ← tier · name · RSC|CLI
## Content modules                    ← module · format · schema · CODEOWNERS?
## Config                             ← routes.ts · program.ts · site.ts
## lib/                               ← module · purpose · server-only?
## Environment variables              ← name · purpose · introduced by
## Stubbed                            ← what · why · which milestone resolves it
## Deferred / out of scope            ← what · the Blueprint § that says so
## Open Blueprint questions (§0.2)    ← status
## Known deviations from architecture ← MUST BE EMPTY, or every entry carries an ADR link
```

**Every Claude Code prompt in this playbook opens with the same four lines:**

> Read `docs/architecture.md` and `docs/STATE.md` in full before writing anything.
> `docs/architecture.md` is frozen and authoritative.
> If any instruction in this prompt conflicts with it, follow the architecture and say so in your summary.
> If something you need does not exist, check `docs/STATE.md` before assuming it is missing.

---

## 0.4 Standing Constraints (SC)

These apply to **every milestone**.

| ID | Constraint | Blueprint |
|---|---|---|
| **SC-1** | **Design philosophy.** *A technical document, typeset with the care of a printed book, for people who read carefully.* Type, space, and rule. Nothing is enclosed. Nothing glows. | §8.0, §14 |
| **SC-2** | **No cards. No shadows. No gradients. No glows. No neon. One accent, ≤2% of pixels.** A card is a failure of hierarchy; a shadow, a failure of contrast; a gradient, a failure of nerve. The only permitted gradient is a `mask-image` edge fade. | §6.4, §8.1, §14.3 |
| **SC-3** | **UX philosophy.** Compression, not seduction. Density, not persuasion. State the cost. Numbers over adjectives. No manufactured urgency, no countdown clocks, no exit-intent modals, no newsletter capture. | §2.1, §1.5, §14.4 |
| **SC-4** | **Component architecture, three tiers, downward imports only.** `ui/ → components/ → features/`. Cross-feature imports banned. Enforced by `eslint-plugin-boundaries` — a **build failure**, not a review comment. | §6, §18.3 |
| **SC-5** | **Six client boundaries, total** (ThemeToggle · MobileMenu · NavLink · Accordion · MarginIndex · ApplicationForm), plus `RouteAnnouncer`. Every one is a **leaf**. `'use client'` requires a justification comment. **A seventh requires an ADR.** | §6.1, §12.2 |
| **SC-6** | **Folder architecture is fixed** (§7). `app/` is routing only; every `page.tsx` under ~40 lines. Do not move, rename, or invent a folder. | §7 |
| **SC-7** | **Naming conventions are fixed** (§15). kebab-case files, PascalCase components, `use-*` hooks, `*Action` server actions, `SCREAMING_SNAKE` constants, no `I` prefix on types. **A name describes what a thing is or does, never what it looks like.** | §15 |
| **SC-8** | **Zero hardcoded values.** No raw hex, no magic numbers, no route string literals outside `config/`, no hardcoded copy outside `content/`. All four are lint-enforced from E01. | §3.4, §8.1, §14.4 |
| **SC-9** | **Accessibility is a gate, not a target.** WCAG 2.2 AA in full. Zero axe violations at any severity. Every state carries ≥2 channels; colour is reinforcement, never signal. Native elements before ARIA. No positive `tabindex`, ever. | §10 |
| **SC-10** | **Performance budgets are deltas over the measured baseline** (E01). `/` ≤15 kB · `/apply` ≤45 kB · others ≤8 kB. LCP ≤1.8 s, INP ≤200 ms, CLS ≤0.05, all p75, mid-tier Android on throttled 4G. | §12.1 |
| **SC-11** | **SEO is deliberately narrow.** Optimise for how the page looks when shared and for someone who already knows its name. Never mark up anything not visible on the page. **If a piece of SEO work makes the page worse for the twelve people we want, it does not ship.** | §11.5 |
| **SC-12** | **Breadcrumbs:** a Server Component taking exactly one prop, `route: RoutePath`, rendered **per page**. `<nav aria-label="Breadcrumb"><ol>`, `aria-current="page"` on the last crumb, separator as CSS `::before`. Mono, **13px floor**, `--text-secondary`. **Never** `usePathname` in an RSC. **No breadcrumb on `/apply/submitted`.** | §4.3, N-3, N-9 |
| **SC-13** | **Responsive:** mobile-first. `lg` (1024px) is the rail threshold. Below it the rail is **dropped, not squeezed** — but the mono voice persists (horizontal breadcrumb, ordinals in section eyebrows). Fluid `clamp()` with `rem`, never pure `vw`. 44×44px targets. 16px minimum on inputs. | §9 |
| **SC-14** | **Motion:** Framer Motion in **exactly two places** (`AnimatePresence` exits; the hero sequence). `LazyMotion` + `domAnimation`, `m.*` only; the full import is ESLint-banned. Everything else is CSS. `prefers-reduced-motion` is handled **once, at the token layer**. No scroll-jacking, no parallax, no count-ups, no scroll-reveal-on-every-section. | §8.7 |
| **SC-15** | **No placeholder copy. No lorem ipsum. Ever.** Real, final-intent words from the first commit. Placeholder copy hides the one failure mode this design cannot survive, and by the time you replace it the layout has been built around a lie. | §20 |

---

## 0.5 The Twelve Invariants

What a reviewer checks when they are tired. **If a future prompt breaks one of these, the architecture wins and the prompt is wrong.**

| # | Invariant | § |
|---|---|---|
| 1 | **A proposal is never lost.** Network failure · 500 · sink outage · double-submit · tab close. | §5.4, §19 |
| 2 | **Eligibility is never revealed on any path that has not proven inbox control.** | §13.4 |
| 3 | **Nobody writes 1,200 words into a form that will reject them for arriving late.** | §2.6, §5.4 |
| 4 | **No cards. No shadows. No gradients.** | §6.4, §8.1 |
| 5 | **Exactly one button in the header. Exactly one primary CTA on the site.** | §4.1, §2.4 |
| 6 | **Six client boundaries. A seventh requires an ADR.** | §6.1 |
| 7 | **No component contains an `if (phase === …)` that produces copy.** | §2.6 |
| 8 | **No hardcoded route, raw hex, or placeholder copy.** | §3.4, §8.1, §20 |
| 9 | **Every state carries at least two channels.** | §10.5 |
| 10 | **Budgets are deltas over the measured baseline.** | §12.1 |
| 11 | **Contrast is a test, not a claim.** | §8.1 |
| 12 | **Adding a route touches three files. Adding a form question touches one line.** | §18.4 |

---

> **PROVENANCE NOTE (persisted 2026-07-13).** The milestone bodies E00–E20 and Appendices A–C below
> are a **faithful structured condensation** of the owner's Playbook v2 paste. Every Standing
> Constraint (SC-1…15) and Invariant (1…12) above is verbatim; for each milestone the **objective,
> file list, hard rules, and Definition of Done are preserved in full**, and the longer prose
> justifications are compressed. The byte-verbatim source is the owner's chat message and may replace
> this file wholesale if literal fidelity is required. Any value that must be *transcribed from the
> Blueprint* (e.g. §8.1 OKLCH ramps, §8.2 type scale, §8.7 durations) lives in `docs/architecture.md`;
> **if it is absent there, the milestone is BLOCKED** — see Appendix A and `docs/STATE.md`.

---
---

# E00 — Architecture Verification *(Gate. No code. Blocks E01.)*

**Objective.** Confirm the Blueprint is signed, the four §0.2 questions have owners, and the two that block early milestones have answers.

**Blocking matrix**

| Q | Question | Owner | Blocks |
|---|---|---|---|
| 1 | What does SGXMeta do? | Product | **E06**, **E14** |
| 2 | Where do applications land? | Backend | **E17 only** — by design |
| 3 | Phase dates, in UTC | Program lead | **E05** |
| 4 | Who reads applications, on what rubric? | Program lead | **E12** (it gets published) |

**DoD.** The four answers (or explicit deferral of Q2) exist and are copied into `docs/STATE.md` at E01.

---
---

# E01 — Project Initialisation, Guardrails & Measured Baseline *(Blueprint M1)*

**Objective.** A deploying Next.js 15 app in which every structural Blueprint rule is machine-enforced before the first component exists — and the framework JS baseline is measured and published.

**Order (exact):** ① `create-next-app` (App Router/TS/Tailwind/pnpm), strip all scaffold assets, no `src/`, no `pages/`. ② tsconfig `strict` + `noUncheckedIndexedAccess`; ban `any`/`@ts-ignore`. ③ ESLint: `eslint-plugin-boundaries` (ui→components→features, errors), `jsx-a11y` as error, `no-restricted-imports` (full `framer-motion`, Lucide barrels), `no-restricted-syntax` (route literals `^/(program|apply|faq|privacy|terms)` outside `config/`). ④ Stylelint: ban `box-shadow`, raw hex outside token file, `border-radius`>6px. ⑤ Husky + commitlint + lint-staged. ⑥ CI: typecheck→eslint→stylelint→build→bundle PR comment. ⑦ Sentry server+client, PII scrubbing on. ⑧ `constants/breakpoints.ts` single source, consumed by tailwind config. ⑨ Remove Tailwind default palette (`bg-blue-500` must not resolve). ⑩ `CODEOWNERS`: `content/legal/**` → legal reviewer (write it even though the path is absent). ⑪ ★ Measure baseline `next build` First Load JS for `/` → `docs/STATE.md` + `README.md`. ⑫ Prove six guardrails via deliberate violations, each failing CI, then revert. ⑬ Blueprint → `docs/architecture.md`; ADR-0001; populate `docs/STATE.md`.

`app/page.tsx` renders the word "Hello" only. Do not install shadcn/Framer/RHF/Zod/next-themes/fonts.

**DoD.** CI green · six violations proven to fail · baseline published · STATE.md populated · app deploys.

---
---

# E02 — Design Tokens, Contrast Gate, Forced Colors *(Blueprint M2a)*

**Objective.** The three-tier token ladder, both themes, the forced-colors layer, and the CI contrast script that makes accessibility a test not a claim.

**SC in force:** SC-1, SC-2, SC-7, SC-8, SC-9, SC-14.

**Files:** `styles/tokens/{primitives,semantic,component,forced-colors,motion}.css` · `constants/{z-index,spacing}.ts` · `scripts/check-contrast.ts` · `docs/contrast-table.md` (generated). Modify `styles/globals.css`, `tailwind.config.ts`, `.github/workflows/ci.yml`, `docs/STATE.md`.

**Hard rules.**
- Tier 1 `primitives.css` — transcribe §8.1 ink + brass ramps exactly, in OKLCH, plus `--signal-red`/`--signal-green`. **The only file with raw colour values.** Do not adjust a single value.
- Tier 2 `semantic.css` — both themes keyed by `[data-theme]`. **Two ARB corrections, do not "fix" back:** `--text-muted` is `ink-500` (dark) / `ink-600` (light) — NOT symmetric; `--accent-bg` in light is `ink-950`, NOT brass.
- Tier 3 `component.css` aliases Tier 2 only. A component never reaches Tier 1.
- `forced-colors.css` — hairlines→`CanvasText`; inputs get a 4-sided border (`ButtonBorder`); focus ring→`Highlight` `forced-color-adjust:none`; accent→`LinkText`.
- `motion.css` — four durations + two easings from §8.7; `prefers-reduced-motion:reduce` → every duration `1ms`, here, once.
- Tailwind: semantic utilities only; no literal colour reaches the config.
- ★ `check-contrast.ts` — compute every fg/bg pair in both themes, check focus ring against **both** `--surface` and `--surface-raised`, fail the build on any failure, emit `docs/contrast-table.md`; required CI job. Prove it: set `--text-muted` to `ink-500` in light → CI rejects → revert.
- Name no token for appearance; add no box-shadow/card/gradient token; build no component.

**DoD.** Both themes switch; `check:contrast` green + required in CI; deliberate failure observed and reverted; zero client JS; STATE.md token inventory.

---
---

# E03 — Typography, Fonts, Theming, CSP Nonce, `/dev/tokens` *(Blueprint M2b)*

**Objective.** Four self-hosted variable faces with zero-CLS loading, the theme provider with its CSP conflict resolved here (not deferred), and the `/dev/tokens` page Design signs off on.

**Files:** `public/fonts/*.woff2` · `lib/fonts.ts` · `styles/tokens/typography.css` · `providers/theme-provider.tsx` (**BOUNDARY 1/6**) · `components/ui/theme-toggle.tsx` · `middleware.ts` · `app/dev/tokens/page.tsx` · `docs/adr/0002-next-themes-csp-nonce.md`.

**Hard rules.**
- Self-host Newsreader / Newsreader Italic / Geist Sans / Geist Mono (Latin subset, WOFF2). No CDN font request, ever.
- Per-route: preload Geist Sans + Newsreader; do **not** preload Geist Mono; Newsreader Italic on Reference routes only (Geist Sans has no true italic; no synthetic obliques).
- `size-adjust`-matched fallback → **zero CLS** on `font-display:swap`; measure it (cold cache, throttled).
- `typography.css` — the **hand-tuned** §8.2 scale (do not regularise to 1.2). Fluid `clamp()` in `vw`+`rem`, never pure `vw`. Negative tracking scales with size. Mono floor 13px, uppercase, 0.08em. `font-optical-sizing:auto`. `tabular-nums` on dates/ordinals/counters/OTP. `overflow-wrap:anywhere`. 66ch prose / 52ch hero lede; body leading 1.65.
- `middleware.ts` mints per-request CSP nonce; §13.1 header set in `next.config.ts` (`metadataBase` set).
- ★ Resolve the CSP conflict here: thread nonce through next-themes, or the documented cookie-based server-rendered theme class. No `unsafe-inline`. ADR-0002.
- `/dev/tokens` — whole system, both themes, noindex, not in registry, stripped from prod.

**DoD.** Zero third-party font requests; CLS 0 on swap; theme toggles with no flash **and** no `unsafe-inline`; Newsreader Italic absent from `/`, present on a Reference route; mono never <13px; `check:contrast` green; **client boundaries 1/6**; ADR-0002; **Design signs off on `/dev/tokens` (hard gate)**; STATE.md updated.

---
---

# E04 — The Route Registry *(Blueprint M3a — §3.4, the highest-value file)*

**Objective.** Make it structurally impossible for nav, breadcrumbs, metadata, sitemap, robots, and structured data to disagree — declare every route once, derive all consumers.

**Files:** `config/routes.ts` · `config/site.ts` · `types/routes.ts` · `lib/seo/metadata.ts` · `app/sitemap.ts` · `app/robots.ts` · seven empty route shells (`program`, `apply`, `apply/submitted`, `faq`, `privacy`, `terms`) · `app/not-found.tsx`.

**Hard rules.**
- `RouteDefinition` per §3.4: `path · label · title · description(phase) · class · rail · inPrimaryNav · inFooterNav · breadcrumbTrail · phaseGuard? · sitemap · robots · og`. `description` is a **function of phase** (E05 supplies it); `breadcrumbTrail` is an **array** even when `['/']`; `phaseGuard` declared now, consumed E05.
- `RoutePath` is a **union derived from registry keys** (not hand-written). A typo does not compile.
- Seven entries, classes per §3.2: `/` Editorial `rail:false` · `/program` Editorial `rail:true` · `/faq`/`/privacy`/`/terms` Reference · `/apply` Transactional · `/apply/submitted` + `404` Minimal. **Four classes; the rail is a prop of Editorial.**
- `generateMetadata` reads the registry. Titles `{Page} — SGXMeta Builder Program`, <60 chars (asserted in a test). Descriptions 150–160.
- `sitemap.ts`/`robots.ts` from the registry; `lastModified` from **git**, not `new Date()`; disallow `/api/` + `/apply/submitted`; `/apply/submitted` + `404` noindex.
- Empty shells only (`<main id="main">`). **Do not create `app/program/[cohort]/`** (reserved v1.1). No eighth route.

**DoD.** Seven routes resolve, correct metadata; sitemap/robots from registry; `<Link href="/programme">` fails typecheck; **client boundaries 1/6**; STATE.md lists every route with class/rail/guard/cache.

---
---

# E05 — The Program Phase Machine *(Blueprint M3b — §2.6)*

> **BLOCKED unless the UTC phase dates (§0.2 Q3) are in `docs/STATE.md`. If absent, STOP — do not invent dates.**

**Objective.** Make the site a function of time. Seven phases from one UTC-dated config; `/apply` guarded at the edge; caching that can express a deadline.

**Files:** `config/program.ts` · `lib/program/get-phase.ts` + `.test.ts` · `lib/utils/format-date.ts` · `components/program/{deadline,phase-gate,phase-aware-cta}.tsx` · `app/api/revalidate-phase/route.ts` · `vercel.json`. Modify `middleware.ts`, `config/routes.ts`, `app/{page,program/page,faq/page}.tsx`, STATE.md.

**Hard rules.**
- Seven phases (`announced→open→closing_soon→closed→in_review→cohort_active→complete`) with UTC instants; env-overridable; phase never from a database; Zod-validated at build (out-of-order dates fail).
- `getProgramPhase(config, now)` is **pure** — `now` is an argument, no `Date.now()` inside. `get-phase.test.ts` tests every boundary ±1ms (the highest-value test file; do not skimp).
- `format-date.ts` — UTC instant → visitor local zone, **zone named**; `Intl.DateTimeFormat` only. **No date library.**
- `/apply` guard in **middleware**: outside `open`/`closing_soon` → 308 to `/program` at the edge, no render.
- No `if (phase===…)` copy in components (Invariant 7). No countdown clock.
- `revalidate:300` on `/`,`/program`,`/faq`; `/privacy`,`/terms`,`/404` keep `revalidate:false`; cron purge at each boundary.

**DoD.** Boundary tests exhaustive/green; all seven phases walked on the clock; a human has seen `closed`; **1/6**; STATE.md records phase config + env override name.

---
---

# E06 — The Content Layer *(Blueprint M3c)*

> **BLOCKED unless §0.2 Q1 (what SGXMeta does) is answered in `docs/STATE.md`. Structure is unaffected; every word is not.**

**Objective.** MDX for prose, TS for structure, Zod-validated at build, `content/ui.ts` for every user-visible string, CODEOWNERS live on legal. The CMS seam.

**Files:** `content/schema.ts` · `content/{home,timeline,propositions,ui}.ts` · `content/program/*.mdx` · `content/faq/*.mdx` (stable `id` frontmatter) · `content/legal/{terms,privacy}.mdx` · `lib/content/{load-mdx,load-structured,index}.ts` · `mdx-components.tsx`. Modify `next.config.ts`, `CODEOWNERS`, STATE.md. Deps: `@next/mdx`, `zod`.

**Hard rules.**
- Components never read a file — they call a `lib/content/` loader (the seam). Prose = MDX (validated frontmatter); structure = TS; no prose in TS template literals.
- Zod at build: a missing FAQ answer fails the build. FAQ answers carry stable `id` (deep-link + FAQPage contract).
- `content/ui.ts` = every string; zero hardcoded copy in components. `mdx-components.tsx` maps to **our** typography (`em`→serif italic); no `@tailwindcss/typography` defaults.
- SC-15 absolute: **no lorem ipsum** — missing copy → leave module out, record as stubbed. No FAQ answer that says "see the program page."
- Copy voice §14.4: sentence case, active voice, numbers over adjectives, state the cost, errors instruct (never "Oops!"), no superlatives/exclamations.

**DoD.** Deleting an FAQ answer body fails the build; grep finds zero hardcoded copy in components; CODEOWNERS protects legal; phase-keyed strings resolve for all seven phases; STATE.md lists every module + names anything stubbed.

---
---

# E07 — Layout Primitives & the Four Layout Classes *(Blueprint M4)*

**Objective.** Build the layout system so no page invents chrome.

**Files:** `components/layout/{container,section,stack,grid,rule,margin-rail,page-header}.tsx` · `components/layout/{editorial,reference,transactional,minimal}-layout.tsx` · `components/typography/{display,heading,lede,text,mono,eyebrow,ordinal,prose}.tsx` · `components/content/surface.tsx` · `app/dev/layouts/page.tsx`. Modify `app/layout.tsx`, `eslint.config.mjs`, STATE.md.

**Hard rules.**
- `Container` is the **only** component setting horizontal padding (`prose` 680 / `content` 1080 / `wide` 1280 / `full`). `Section` is the **only** one setting vertical section padding (tight 64/80 · default 96/128 · loose 128/192).
- `Rule` is a component, not `<hr className>`.
- **Four** layout classes; the rail is a **prop** of Editorial (`/` is Editorial `rail:false`). Implement as plain RSCs composed by each `page.tsx` — **not** nested `layout.tsx`.
- `MarginRail`: **content-first DOM order**, rail placed by CSS grid (200/48/content, sticky top 96). Below `lg` dropped not squeezed; voice persists (horizontal breadcrumb + ordinals in eyebrows).
- `Heading` decouples `as` from visual level. `PageHeader` makes the `<h1>` focusable (`tabIndex={-1}`). `cva` for variants; >6 props → a slot.
- **No `Card`, ever, under any name.** `Surface` is the only bordered container, lint-allowlisted to exactly three file paths. All RSC; **zero client boundaries added**.

**DoD.** Four classes render at 375/768/1023/1024/1440 both themes; Playwright tab-order test (h1 before rail) committed + green; grep proves only `Container` sets horizontal padding; a 4th `Surface` fails lint; zero client JS; STATE.md lists every primitive with tier + RSC/CLI.

---
---

# E08 — Navigation Chrome *(Blueprint M5a)*

**Objective.** Header, footer, mobile menu, skip link, route announcer — and shadcn/ui enters, stripped on the way in.

**Files:** `components/navigation/{header,nav-link,mobile-menu,footer,footer-column,external-link,skip-to-content,route-announcer}.tsx` · `components/ui/{button,dialog}.tsx` (stripped) · `hooks/use-media-query.ts` · `icons/index.ts` (custom marks only) · `docs/adr/0003-shadcn-strip-on-entry.md`. Modify `app/layout.tsx`, `components.json`, STATE.md. Deps: `shadcn/ui` (Radix), `lucide-react`.

**Hard rules.**
- Install shadcn as a delivery mechanism for **Radix behaviour**; strip every visual class (`rounded-lg`, `shadow-sm`, `bg-card`, `ring-*`) on entry, before committing; `--radius:4px` at OUR tokens. ADR-0003.
- Header **static** — no scroll listener, no reappearing utility bar (delete v1's). **Exactly one button (Apply)**, forever. Three nav items, no dropdowns.
- Mobile: **Apply always visible, never behind the hamburger**. Mobile menu is a full-screen Radix Dialog (Program · FAQ · rule · Privacy · Terms · theme toggle).
- Nav from `config/routes.ts`; active = accent + underline + `aria-current`. No newsletter capture.
- `RouteAnnouncer` moves focus to new `<h1>` + polite live region. Header stays an RSC rendering client **islands**. Lucide imported at call sites; `stroke-width:1.5`; icons rare.
- Buttons: 120ms ease-out on background/border/opacity; **never `transform:scale()`**; `:active` = 1% opacity drop.

**Client boundaries:** NavLink + MobileMenu = 2 of 6 (ThemeToggle #1). RouteAnnouncer is separate (does not consume one of six). **After E08: 3/6.**

**DoD.** Playwright: skip link first, focus trap, focus restored, focus→h1 on nav, active state; axe zero every viewport/theme; no scroll listener; every shadcn component stripped; `icons/` has no Lucide re-export; ADR-0003; STATE.md 3/6; **navigation frozen**.

---
---

# E09 — Breadcrumbs & the Margin Rail *(Blueprint M5b)*

> Contains the explicit correction of v1's "RSC breadcrumb via `usePathname`" — which cannot exist.

**Files:** `components/navigation/breadcrumb.tsx` (RSC, one prop) · `components/navigation/margin-index.tsx` (**BOUNDARY 4/6**, IntersectionObserver) · `hooks/use-active-section.ts` · `lib/seo/breadcrumb-schema.ts` (wired E18). Modify the four layout classes + `page-header.tsx`, STATE.md.

**Hard rules.**
- `Breadcrumb` = Server Component, **one prop `route: RoutePath`**, rendered **per page** (never from a layout). Trail from the registry. `<Breadcrumb route="/programme" />` must not compile.
- Semantics: `<nav aria-label="Breadcrumb"><ol><li><a>`, `aria-current="page"` last, separator as CSS `::before` on `li + li`. Mono 13px floor, uppercase 0.08em, `--text-secondary`; current `--text-primary`; **never `--text-muted`**.
- The rail is a table of contents: `<nav aria-label="On this page">` with **real links**; activating one **moves focus** to the heading. Current section = accent + 1px accent rule + `aria-current`; 120ms colour transition, nothing moves.
- Below `lg`: rail dropped, voice persists (horizontal breadcrumb, ordinals in eyebrows). **No breadcrumb on `/apply/submitted`.**
- `BreadcrumbList` JSON-LD from the **same** registry lookup as the visible breadcrumb (test equal). No Framer Motion; don't exceed 4/6.

**DoD.** Typo test fails to compile; breadcrumb on every non-home route except `/apply/submitted`; TOC activation moves focus; tab order content-before-rail; axe green; schema trail === visible trail; STATE.md 4/6.

---
---

# E10 — `/privacy`, `/terms`, `/404` *(Blueprint M6 — shipped before the homepage)*

**Files:** `components/feedback/error-state.tsx` · `app/error.tsx` · `app/global-error.tsx` · `styles/print.css`. Modify `app/{privacy,terms}/page.tsx`, `app/not-found.tsx`, `styles/globals.css`, STATE.md.

**Hard rules.**
- `/privacy` + `/terms` — Reference class, rail on, content from `content/legal/*.mdx`; `§` numbering in the rail; plain-English summary above the legal text (a permitted `Surface` use); Newsreader Italic for `<em>`; `revalidate:false`; **indexed** (trust surfaces).
- `styles/print.css` — a real light-theme print stylesheet; prove it by printing `/terms` to PDF and looking at it.
- `/404` — Minimal: mono `404`, one line, three links (Home/Program/Apply), noindex. No joke/illustration/animation.
- `error.tsx` + `global-error.tsx` render a shared `ErrorState` with a working Reset; errors instruct, never apologise/"Oops!"; copy from `content/ui.ts`.
- **If a gap is exposed upstream (E02–E09), fix it upstream — never patch locally.**

**DoD.** Three routes correct both themes/all breakpoints; print output reviewed by a human; upstream gaps fixed upstream; axe/contrast green; Lighthouse ≥98; JS delta ≤8 kB; STATE.md updated.

---
---

# E11 — `/faq` *(Blueprint M7)*

**Files:** `components/ui/accordion.tsx` (shadcn, stripped, CSS height animation) · `features/faq/{faq-group,faq-item}.tsx` · `hooks/use-faq-deep-link.ts`. Modify `app/faq/page.tsx`, STATE.md. **BOUNDARY 5/6** (Accordion).

**Hard rules.**
- Reference layout, rail on; four groups (Eligibility · The program · Money & IP · After the program).
- Accordion height via CSS `grid-template-rows:0fr→1fr`. **No Framer Motion** — bundle assertion proves absence. `--duration-base` (220ms), `--ease-out`; reduced motion already handled at token layer.
- All items closed on load. ★ Deep-linking: `/faq#id` opens + scrolls + **focuses** (stable ids from E06). Terminal CTA phase-aware; `revalidate:300`; `FAQPage` JSON-LD from the same MDX; no cards.

**DoD.** Playwright deep-link opens+scrolls+focuses; full keyboard traversal; axe green; **zero framer-motion in `/faq` bundle**; JS delta ≤8 kB; **5/6**; STATE.md updated.

---
---

# E12 — `/program` *(Blueprint M8 — first real test of the design thesis)*

> **BLOCKED unless §0.2 Q4 (selection rubric) is answered in `docs/STATE.md` — it gets published.**

**Files:** `features/program/{program-section,selection-rubric,provision-list,cost-list}.tsx` · `components/content/{definition-list,definition-row}.tsx`. Modify `app/program/page.tsx`, STATE.md.

**Hard rules.**
- Editorial layout, rail on, `§` ordinals, `MarginIndex` live. Sections in order: Overview · Eligibility (self-audit checklist) · Structure week-by-week · What we provide (**numbers**) · What we ask (honest cost) · Selection process (**published rubric**) · Terms in plain English → `/terms` · Apply.
- Least flattering facts get the largest type; business goal is to **reduce** raw application volume. Numbers over adjectives (name+role for mentorship).
- **Definition lists, not feature grids. No cards / shadows / gradients / stat bands / scroll-reveal.**
- Phase-aware throughout; no `if (phase===…)` in components; `revalidate:300` + cron; flag any superlative in content; add no client boundary (still **5/6**).

**DoD.** Rail scroll-linked with focus movement; rubric on the page; zero cards; phase-correct in all seven phases; Design reviewed the **live** page; axe/contrast green; Lighthouse ≥98; JS delta ≤8 kB; STATE.md updated.

---
---

# E13 — The Field Manifest *(Blueprint M10a — pulled forward)*

**Objective.** One file; everything downstream derived. Adding a question is a one-line change; the homepage preview cannot lie about the form.

**Files:** `features/application/fields.ts` (the manifest) · `features/application/schema.ts` (derived) · `features/application/fields.test.ts` · `lib/validation/count-code-points.ts` · `docs/adr/0004-field-manifest-limits.md`. Deps: `zod` (present). **Renders nothing; zero client JS.**

**Hard rules.**
- `fields.ts` `as const satisfies FieldDefinition[]`; each field `id · step · label · help · type · limit · rows · required · autoComplete`; **eleven fields across three steps** (§5.4). Field ids become a union type.
- `schema.ts` **derived by mapping over the manifest** — never hand-written; adding a field requires no other edit. Downstream (all derived): Zod schema · form (E15) · homepage preview (E14) · confirmation email (E17) · analytics event names.
- Limits counted in **code points** (`[...str].length`), not UTF-16 (test CJK/emoji/combining). Name field: `min(1).max(120)`, **no regex ever** (test `O'Brien`, `李`, a mononym). Email validated by sending. `.max()` on every string; `.strict()` on the object (unknown keys rejected).
- ADR-0004 caps it **before it is tested**: no conditional fields, no cross-field rules, no dynamic sections. First real need → abandon the manifest for a hand-written form.

**DoD.** Schema fully derived (prove by adding a throwaway field); code-point counting correct for CJK/emoji; no regex on names; ADR-0004; zero client JS; STATE.md records the manifest as the single source for four consumers.

---
---

# E14 — `/` Landing *(Blueprint M9 — an assembly job)*

**Files:** `features/hero/hero-sequence.tsx` (**BOUNDARY 6/6**, LazyMotion + domAnimation) · `features/timeline/{timeline,timeline-node}.tsx` · `features/application/application-preview.tsx` (renders from the manifest) · `components/content/proposition.tsx` · `providers/motion-provider.tsx` · `animations/{variants,easings,durations}.ts`. Modify `app/page.tsx`, STATE.md. Deps: `framer-motion` (first appearance).

**Hard rules — seven sections, in order, nothing else.**
1. **Hero (the thesis):** no image/gradient/mockup. Mono eyebrow (phase) → display headline → 52ch subhead → **one button + one link** → deadline in local time. No countdown.
2. **The one orchestrated moment:** hero load sequence (rise 8px, fade, 400ms, 60ms stagger, once/session). LazyMotion + domAnimation, `m.*` only (~5 kB). **Kill-switch at E19** (>5 kB → CSS). Every duration/easing/variant in `animations/`; no inline `transition={{}}`.
3. **Why this program — three propositions.** No cards; whitespace groups.
4. **What builders receive — a definition list.** Number for funding; name+role for mentorship.
5. **Timeline** — the only earned numbered markers; node state from the phase machine; `<ol>` + `aria-current="step"`; **vertical even on desktop**.
6. **Application Preview** — RSC rendering from `fields.ts`; every question/limit/requirement; "Most applications take about eight minutes."
7. **FAQ** (five highest-anxiety) → "All questions →". **Footer.**
- No background-colour bands; no scroll-reveal. Editorial layout, **rail off**, no breadcrumb. `revalidate:300` + cron.

**DoD.** Exactly seven sections; hero respects reduced motion (final state); bundle shows LazyMotion not full library; **preview/form label-equality test committed**; JS delta ≤15 kB; Lighthouse ≥98; LCP ≤1.8 s; **client boundaries 6/6 (CLOSED)**; STATE.md updated.

---
---

# E15 — `/apply`: Form, Validation, Draft *(Blueprint M10b — the largest milestone)*

**Files:** `features/application/components/{application-form,application-step,draft-restore-notice}.tsx` (ApplicationForm = **BOUNDARY 6/6**) · `features/application/use-application-draft.ts` (the only localStorage) · `components/form/{form,form-field,text-field,text-area,select-field,field-set,character-countdown,form-progress,form-error-summary,submit-button,honeypot}.tsx` · `components/ui/{input,textarea,label,select,confirm-dialog}.tsx` (stripped). Deps: `react-hook-form`, `@hookform/resolvers`.

**Hard rules.**
- Transactional layout, 560px centred. **Reduced header: wordmark + breadcrumb only; no nav links, no Apply button.**
- Render the entire form from `fields.ts`; **no hardcoded label/help/limit**. Three fieldsets on **one page** (not a routed wizard, not a 14-field wall).
- ★ **Validation asymmetry:** validate on **blur** (never on change) for a not-yet-completed field; **re-validate on change** once errored so the error clears immediately. **Named Playwright test.**
- Ruled inputs (§8.6): transparent bg, **1px bottom border**; rest `--border-hairline` / hover `--border-strong` / focus accent border + 2px ring / error red border + icon + text + `aria-invalid` (three channels). 48px height, **16px min** font. Forced-colors → box.
- Labels always visible, always above; no placeholders-as-labels, no floating labels.
- `CharacterCountdown` appears past 80%; announces at 80% + limit, **not per keystroke**; code-point counting.
- Draft: debounced 500ms, versioned key; restore with a **dismissible notice** (never silent); "Start over" is the one permitted `ConfirmDialog`; draft-notice exit is Framer Motion's second/final use.
- `<noscript>` honest message; honeypot hidden/`aria-hidden`/`tabindex="-1"`; on failed submit focus first invalid field + announce count; copy from `content/ui.ts`. **The form cannot submit yet.**

**DoD.** Keyboard-only completion; axe green; named asymmetry test passes; JS delta ≤45 kB; no hardcoded labels (grep); STATE.md: form complete, **NOT submittable**.

---
---

# E16 — `/apply`: Eligibility & OTP *(Blueprint M10c — the single most dangerous milestone)*

**Files:** `features/application/components/eligibility-gate.tsx` · `components/form/otp-input.tsx` · `app/api/otp/route.ts` · `lib/eligibility/lookup.ts` (`import 'server-only'`) · `lib/email/{client.ts,templates/otp.ts}` · `lib/ratelimit/index.ts` · `docs/adr/0005-otp-not-auth-not-captcha.md`. Deps: Upstash Redis, transactional email, SGXMeta lookup creds.

**Hard rules.**
- ★ **Invariant 2:** eligibility never revealed on any path that has not proven inbox control. `/api/otp` returns a **byte-identical** response (body, status, **timing**) for real and fake emails. **Automated test asserts it** (most important test in the milestone).
- `lib/eligibility/lookup.ts` is `import 'server-only'` — the **only** place the SGXMeta call lives (a leaked token becomes a build error; SSO in v2 changes only this file).
- Code sent when the applicant reaches **Step 3**, not at submit.
- OTP: 6 digits · single-use · **10-min TTL** · **hashed at rest** · **5-attempt lockout/email**.
- `OtpInput`: paste-aware (six digits), auto-advance, Backspace traversal, arrows, `inputmode="numeric"`, `autocomplete="one-time-code"`, mono `tabular-nums`.
- Rate limits: 3 OTP/10min/email · 10/h/IP · 5 submissions/h/IP; **fails closed**; tuned to a **modelled** peak.
- **No CAPTCHA.** Deliverability (SPF/DKIM/DMARC, dedicated subdomain, plain-text-first) tested against Gmail/Outlook/Proton/Exchange before launch.

**DoD.** Enumeration test green (body+status+timing); code arrives at Step 3; lockout/expiry/hashing correct; OtpInput paste + iOS autofill; **service token not in client bundle (grepped)**; zero CAPTCHA; ADR-0005; STATE.md records new env vars.

---
---

# E17 — `/apply`: Submission Pipeline & `/apply/submitted` *(Blueprint M10d)*

> **§0.2 Q2 (where applications land) required now — and only now.**

**Files:** `app/apply/actions.ts` (`'use server'`, the only server action file) · `lib/applications/{durable-append,sink.types,sink,deliver,dedupe}.ts` · `lib/email/templates/confirmation.ts` (full copy of the application) · `features/application/submission-summary.tsx` · `docs/adr/0006-durable-write-first.md`. Modify `app/apply/submitted/page.tsx`, `application-form.tsx`, STATE.md.

**Hard rules.**
- Pipeline (exact order): server Zod parse (unconditional) → rate limit + honeypot + timing (<3 s → reject) → OTP verify (or flag `unverified`) → **durable append (commit point, a store we operate)** → receipt + `redirect('/apply/submitted')`. Then async/retryable/idempotent: deliver to `ApplicationSink` · send confirmation email (full copy) · emit analytics.
- Commit point is **ours**, not a partner API; downstream outage must **not** fail the user's request; confirmation shown only after the durable write.
- Idempotency via client `submissionId`. One application per verified email per cohort (dupe returns the original date + ref, not an error).
- Unverified escape hatch: stored **separately**, rate-limited harder, purged after 72h, **never enters the review queue** until verified, returns a **neutral receipt**, **never reveals eligibility** (E16's fix holds).
- `/apply/submitted`: Minimal, **no breadcrumb**, state-guarded (direct visit → `/apply`), noindex, POST-redirect-GET. Failure states preserve every keystroke; never clear the form.

**DoD.** A 1,200-char proposal survives all five (network failure · 500 · sink outage · double-submit · tab close); sink outage does not fail the request; dupe returns original ref; confirmation email has full copy; unverified → neutral receipt; direct `/apply/submitted` redirects; back button does not resubmit; ADR-0006; STATE.md updated.

---
---

# E18 — SEO & Structured Data *(Blueprint M11)*

**Files:** `components/seo/json-ld.tsx` · `components/seo/{organization,website,webpage,program,faq}-schema.tsx` · `app/**/opengraph-image.tsx` (root, program, apply, faq) · `scripts/validate-schemas.ts`. Modify `lib/seo/metadata.ts`, pages, `app/sitemap.ts`, CI, STATE.md.

**Hard rules.**
- Metadata is a **function of phase**. Titles <60 (tested); descriptions 150–160 (a sentence, not a keyword bag).
- Schemas: Organization · WebSite · WebPage · **BreadcrumbList** (from the registry; test equals visible breadcrumb on every route) · **FAQPage** (from the same MDX) · **EducationalOccupationalProgram** on `/program` (real UTC `applicationDeadline`, `programPrerequisites`).
- `validate-schemas.ts` in CI (a subtly invalid schema is worse than none); `JsonLd` uses a strict serializer.
- OG images: one typographic template (title in Newsreader on graphite, brass hairline, mono eyebrow), phase-aware, edge-cached, 1200×630. No screenshots/logo-on-gradient/stock. Reviewed in Slack/iMessage/X/LinkedIn (not a preview tool).
- **Never mark up anything not visible on the page.** `/apply/submitted` + `/404` noindex.

**DoD.** Every route phase-correct in metadata; all JSON-LD passes Rich Results in CI; breadcrumb schema === visible breadcrumb (tested); OG reviewed in four real clients; zero JS added; STATE.md updated.

---
---

# E19 — Performance & Accessibility Gate *(Blueprint M12 + M13 — a gate)*

**Files:** `.github/workflows/lighthouse.yml` · `scripts/check-bundle-budget.ts` · `e2e/a11y.spec.ts` · `docs/perf-report.md` (generated). Modify CI, `hero-sequence.tsx` (only if kill-switch fires), STATE.md.

**Hard rules.**
- Budgets are **deltas over the E01 baseline**: `/` ≤15 kB · `/apply` ≤45 kB · others ≤8 kB · CSS ≤20 kB. CI-enforced; build fails on regression.
- ★ **Framer Motion kill-switch (D-6):** measure the real contribution; **>5 kB → remove it**, rewrite the hero in CSS (`animation-delay` for stagger; identical visual result). Report the number either way.
- Verify **zero font-swap CLS** (cold cache, throttled). Lighthouse ≥98 on all four categories × seven routes. axe **zero violations** every route × 3 viewports × 2 themes.
- Manual (all required): full keyboard; VoiceOver (Safari) + NVDA (Firefox) on `/` and `/apply`; **Windows High Contrast** (inputs/hairlines/focus visible); 400% zoom + **200% text-only zoom with the rail active**; `prefers-reduced-motion` verified by turning it on. Test on **mid-tier Android on throttled 4G**.
- Verify **exactly six** client boundaries (catch any stowaway). Fix a11y failures in the implementation, not the design.

**DoD.** Every budget met as a delta (CI); Framer Motion ≤5 kB or removed (state which); zero CLS; Lighthouse ≥98; zero axe violations; HCM pass; VO+NVDA pass; usable at 400%/200% zoom; exactly six boundaries; `docs/perf-report.md` committed; STATE.md final numbers + kill-switch outcome.

---
---

# E20 — Security, Load, Copy Freeze & Production Audit *(Blueprint M14+M15+M16 — the launch gate)*

**Files:** `docs/RUNBOOK.md` · `e2e/security.spec.ts` · `scripts/load-test.ts`. Modify `README.md`, `content/**` (copy edit), `docs/contrast-table.md` (regenerated), STATE.md.

**Hard rules.**
- **Security:** CSP strict/nonce-based, verified **in production**. **Enumeration test green on BOTH paths** (`/api/otp` **and** the unverified-submission path). No secrets in the client bundle (**grepped**). PII redaction verified by **reading the logs** (positive allowlist). Rate limits load-tested at **3× modelled peak**, zero legitimate rejections. Retention job runs; deletion address works; DPA signed.
- **Copy freeze (protected week):** **every word read aloud by someone who did not write it**, against §14.4 as review criteria. Re-read §20 weakness 4 — this design cannot survive mediocre writing.
- **Audit:** walk §19 line by line, every box initialled by a **named owner**. Re-run the **five-way data-integrity test**. Rehearse **every** phase transition on the clock — **a human must see `closed`** before it goes live. Write `docs/RUNBOOK.md` with named on-call (alert: zero submissions in 6h during `open` → page). `docs/STATE.md` "Known deviations from architecture" **MUST BE EMPTY** (or each entry carries an ADR link). **If not empty, we do not launch.**

**DoD.** §19 fully green and signed by named owners — then, and only then, deploy.

---
---

## Appendix A — The blocking matrix

| Milestone | Blocked by | Nature |
|---|---|---|
| E05 | **§0.2 Q3** — phase dates, UTC | **Hard stop.** Claude Code must refuse and say so. |
| E06, E14 | **§0.2 Q1** — what SGXMeta does | **Hard stop.** Structure is unaffected; every word is not. |
| E12 | **§0.2 Q4** — the selection rubric | **Hard stop.** It gets published. |
| E17 | **§0.2 Q2** — where applications land | **Not a stop before E17** — that is what the `ApplicationSink` seam is for. |

## Appendix B — Client boundary ledger *(six, and no more; a seventh requires an ADR)*

| # | Boundary | Introduced | Why |
|---|---|---|---|
| 1 | `ThemeToggle` | E03 | `useTheme` |
| 2 | `NavLink` | E08 | `usePathname` |
| 3 | `MobileMenu` | E08 | Radix Dialog |
| 4 | `MarginIndex` | E09 | IntersectionObserver |
| 5 | `Accordion` | E11 | Radix |
| 6 | `ApplicationForm` | E15 | RHF + the whole form subtree |
| — | `RouteAnnouncer` | E08 | ~20 lines in the root layout. Does **not** consume one of the six. |
| — | `error.tsx` | E10 | A framework file. Not a design decision. |

**Every boundary is a leaf.** The header is a Server Component that renders client islands.

## Appendix C — What every PR reviewer checks

1. Count the sections. Seven on the homepage. Not eight.
2. Grep for a card. There is no card component. There never will be.
3. Grep for a route literal. Lint should have caught it. Be the second gate.
4. Grep for a hardcoded string in a component. It belongs in `content/ui.ts`.
5. Look at the bundle diff. A regression should be as visible as a failing test.
6. Check the client-boundary count. Six. If seven, where is the ADR?
7. Check `STATE.md`. Updated? Deviations section empty?
8. Try to break the guardrails. Commit a `box-shadow`. It should fail.

---

*The program is asking twelve builders to do their best work.*
***The site should be evidence that we did ours.***
