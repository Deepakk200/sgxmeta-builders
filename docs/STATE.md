# Repository State

Last updated: §03 "Who Can Apply" redesigned (museum panels, copper accent) — verified — commit pending (owner commits)

## §03 "Who Can Apply" — REDESIGNED (owner directive + reference image)
Replaced the columns-with-mist-dividers version with a two-layer editorial composition (heading +
supporting line/hairline over five equal panels). Reuses tokens/primitives.
- **Museum-panel** style (NOT cards): thin mist border, `bg-paper-raised`, **6px radius** (our token
  cap; the directive's "8px max" honored within the system), generous padding, hover-only motion
  (−1px lift, border→ink/18%, icon circle strengthens, arrow +4px; 200ms; transform/opacity/border
  only, no Framer). Each panel is a real `<Link>` to /apply → keyboard-reachable + focus ring.
- **Accent = --copper** (matches the reference's warm gold; on paper/paper-raised ≈5:1, AA-pass):
  eyebrow rule, the highlighted word, ordinals, category labels, active-panel outline (Enterprise),
  title hairlines, the divider dot. Everything else neutral (ink/slate).
- **Instrument Serif Italic** added (`lib/fonts` + layout var + Tailwind `display-italic`) for the
  true-italic "One" — same family, no synthetic oblique (§8.1). Still three families.
- **Icons** inlined as outline SVGs (ADR-0003; no icon library exists — lucide/@icons banned).
  `BuilderPanel` extracted (local to the section, no duplicate component). Responsive: 5 / 3+2 / 1.
- Verified: tsc · eslint · stylelint · build (compiled ✓). `.next` cleared post-build.
- **Cleanup follow-up:** the old `.who-col/.who-row/.who-bar` rules in `styles/home.css` are now dead
  (the redesign emits none of those classes) — safe to delete in a config/CSS-only pass.

## Production code audit (pre-release cleanup)
Removed (verified safe — tsc/eslint/stylelint/vitest green): `components/navigation/footer-column.tsx`
(orphaned by the §09 footer rewrite), `icons/{menu,close,external}.tsx` + the now-empty `icons/`
(imports are lint-banned; nothing referenced them), and the **`lucide-react`** dependency (only ever
mentioned in a comment). No console/debug statements, no commented-out code, no unused imports/vars
exist (eslint enforces the last). Content-layer `TODO(content)` markers are INTENTIONAL (owner
directive) — kept.
**Flagged, NOT removed (would change architecture — owner decision):** (1) the E07 editorial layout
system (`EditorialLayout`/`MarginRail`/`Reference|Transactional|MinimalLayout`/`PageHeader`/`Surface`)
is now used only by `app/dev/layouts` — candidate for removal if the Manifest layout fully supersedes
it; (2) the Sentry seam (`lib/observability/initSentry*`) is defined but not wired — wire it or drop
`@sentry/nextjs`; (3) trivial obsolete config: `icons` still listed in the eslint `shared` element
pattern.

## /faq + two shared extractions — BUILT (1 of a 5-prompt batch; 4 remaining this batch)
- **Shared `useActiveId` hook** (`hooks/use-active-id.ts`, type `shared`) — the spine's IO logic
  lifted out; `IndexSpine` refactored to consume it (reuse, not rewrite). Also used by the /faq index
  and (next) the legal-page TOC. `components → shared` is allowed by the boundaries rule.
- **Shared `<Accordion>`** (`components/ui/accordion.tsx`) — extracted from the homepage FAQ;
  grid-rows 0fr→1fr, multiple-open, deep-linking (hash → open + scroll + `.faq-flash`
  ultramarine-veil 1.2s, styles/home.css). Homepage `app/_home/faq.tsx` refactored to consume it
  (now a Server Component). This was the one refactor the prompt allowed.
- **`/faq`** (`app/faq/page.tsx` + `faq-index.tsx` client) — header + two-column ≥lg (sticky category
  index left / accordion groups right; horizontal chip row on mobile). Four categories, **19 real
  questions** with real answers. Deep-linkable ids. Bottom "Still deciding?" + Apply CTA.
- Verified: tsc · eslint · stylelint · vitest(11). Build NOT run (protects dev `.next`).

## Remaining in this 5-prompt batch (sequenced, not yet built)
2. **/privacy** — legal doc, 720px, sticky mono TOC (reuse `useActiveId`), 11 real sections, looser
   17px/1.75 type. Counsel-review code comment. (Ask whether to show a UI disclaimer note.)
3. **/terms** — extract a shared `<LegalPage>` from /privacy and refactor /privacy to use it; 14
   sections; Terms↔Privacy cross-link row.
4. **not-found.tsx + error.tsx** — centered 404, broken-connector SVG (draws once, holds), no loop.
5. **Navigation** — 72px desktop (transparent→glass on scroll past 24px, IO inversion over the
   Showcase), mobile full-screen menu (focus trap, Esc, scroll lock), mount in layout, refit every
   page for the 96px anchor offset + top padding. Biggest; done last so it refits finished pages.

## /program + /apply — BUILT
- **`--error` token added** (#a32b2b) — manifest.css + Tailwind (`error`) + CLAUDE.md. Form errors
  only: 2px left border on the message, text stays --ink (no red bg, no shake).
- **Form primitives extended** (`components/ui/form.tsx`, same components, not new): `Segmented`
  gains `onSelect` (interactive) + focus ring; Input/Segmented/Textarea gain `error` display
  (`FieldError`, aria-invalid + aria-describedby).
- **`/program`** (`app/program/page.tsx`, server + RevealGroup) — the full document: page header
  (no visualization) · Eligibility (#eligibility, def-list, mist rules) · Referrals (#referrals,
  editorial + 3-step mono) · **the six stages in full (#stages)** — each: mono index + name, a 28px
  serif artifact line, 2 paragraphs, a "what you get" list (mist rules), and a right-hand mono
  sidebar (duration/involved/needed), separated by full-bleed mist rules + 120px · What we build
  (#build, compact 6-item list linking to /#build, bento NOT rebuilt) · closing CTA band (the page's
  only inversion). Entrance reveals only. Durations are qualitative (only Review's "Five working
  days" is given) — **owner should confirm the durations**.
- **`/apply`** (`app/apply/page.tsx` server + `apply-form.tsx` client) — single 640px column, the
  form IS the page. Uses the extracted primitives (no new form components). Progress rail (4
  segments, active fills; STEP 0X / 04 from focused fieldset). 4 fieldsets, all on one page (not a
  wizard). Conditional referrer input (grid-rows 0fr→1fr, required when visible). Validation on
  blur + submit (shared `features/application/schema.ts` `validate`); errors use the --error
  treatment. **Success state** via AnimatePresence (Framer): RECEIVED card, 28px serif, the four
  answers echoed, "five working days" line, + a server-generated mono ref id. **Error state** = an
  inline banner (never a toast).
- **`/api/apply`** (`app/api/apply/route.ts`) — POST, **server-side zod validation**
  (`applicationSchema`), returns `{ ok, id }`. **Honest STUB** — no persistence/notification
  (wires to E16/E17); documented in the file.
- Verified: tsc · eslint (route-literal + jsx-a11y clean) · stylelint · contrast(18) · vitest(11).
  **`pnpm build` intentionally NOT run** — it clobbers the dev `.next` (recurring 500s); static
  gates cover it. Note: `/apply` 308s → /program while phase = announced (placeholder 2099 dates),
  so it's reachable only when applications open.

## Homepage §08 FAQ + §09 Footer — BUILT (homepage now complete, all 9 sections)
- **§08 FAQ** (`app/_home/faq.tsx`, client) — two-column ≥lg (type left w/ "More questions →" to
  /faq; accordion right). Built from scratch, no library. 6 items, separated by 1px mist rules only
  (no cards/borders/chevrons). Trigger = full-width button, question 20px ink, a 12px "+" that
  rotates 45°→"×" when open; hover → ultramarine. **Height animates via CSS grid-template-rows
  0fr→1fr** (no JS measurement); only JS is the open-set toggle. Multiple open allowed; first open
  on load; reduced-motion → instant. (No-JS shows the first item only — accordion needs JS to toggle.)
- **§09 Footer** (`components/navigation/footer.tsx`, rewritten) — SHARED, every page, SERVER, ZERO
  client JS. Row 1 closer: Instrument Serif 40px "Have an idea? Bring it." + primary CTA "Apply to
  build" → /apply (64px breathing). Row 2: 4-col link grid (2-col md, 1-col mobile) — Program/Apply/
  Resources/Legal, mono headers, links hover→ultramarine + copper underline from the left (pure CSS).
  Row 3 baseline bar: "Sagnex" (Instrument Serif 20px) + "SGXMeta" (mono) · © 2026 · status dot
  "Builder Program · Open"; stacks to 3 centered rows on mobile. No newsletter, no social icons.
  Link structure lives in **`config/footer.ts`** (route literals are config-only, §3.4), passed as a
  prop (footer stays presentational; Support/Status render as plain text — no dead links). `FAQ_PATH`
  added to config/routes.
- **Also (owner request):** removed the "Reviewed in 5 working days · No fee to apply" mono line from
  §07.
- Verified: tsc · eslint · stylelint · vitest(11) · build. `/` First Load **156 kB** (+~1 kB FAQ).
  No browser automation (manual visual QA). **The homepage (§01–§09) is now fully assembled.**
- Interpretation flags carried forward: name still shows both "Sagnex" (Constitution/footer) and
  "SGXMeta" (config/site, footer sub-mark) — owner's canonical spelling still pending. §07 segmented
  active = "App". §06 decorative ultramarine on ink is intentionally subtle.

## Framer Motion — ADOPTED (owner approved, 2026-07-14)
Installed `framer-motion`. Per §8.7, direct `framer-motion` imports are eslint-banned; the SINGLE
sanctioned entry is `components/motion/lazy.tsx` (LazyMotion + `m` + AnimatePresence + MotionConfig +
`MotionProvider` loading domMax). All motion code imports from there, never `framer-motion` directly.
**Bundle: `/` First Load 107 → 155 kB (+~48 kB).** §01–§05's CSS motion was left as-is (works, no
Framer); could be retrofitted for consistency later. **Optimization available:** code-split domMax
via a dynamic `features` import so it loads with the (below-fold) showcase instead of on initial load.

## Homepage §06 Featured Showcase + §07 Application Preview — BUILT
- **§06** (`app/_home/showcase.tsx`, client) — the ONE inverted section (bg-ink, text-paper,
  ink-soft raised). Tabbed showcase, 6 device/interface mockups in pure DOM+SVG (Laptop app shell ·
  Desktop split-view with an 8-line syntax-highlighted TS fn + terminal · dual phone frames · a
  dashboard: SVG area chart + 3 stat tiles + table, consistent numbers · AI node graph
  Input→Retrieve→Reason→Tool→Output with a copper pulse on tab-open · full browser chrome +
  sagnex.build wireframe). Frames: mist@24%-on-ink, ink-soft, 4px, **one 1px inner top highlight @6%
  white — the only glass moment (Constitution-sanctioned)**. Framer: `layoutId` slides the tab
  underline, `AnimatePresence mode="wait"` crossfades (opacity+8px y, 250ms), frame reserves the
  tallest height (min-h-[380px], no jump). Real tablist/tabs/tabpanels; no autoplay; reduced-motion
  via MotionConfig. Eyebrow lifted to `#8a93a3` on ink (slate fails AA on ink).
- **§07** (`app/_home/application-preview.tsx`) — two columns: left type + the ONLY real control
  (CTA → /apply); right an INERT, visually-complete preview of the real form (aria-hidden,
  pointer-events-none, tabIndex -1). **Form primitives EXTRACTED to `components/ui/form.tsx`
  (Input/Segmented/Textarea/SubmitButton/FieldLabel) — Prompt 13's Apply page imports the same
  ones.** One life sign: the first field types in on scroll-into-view (`app/_home/type-in.tsx`,
  client, reduced-motion → instant, complete without JS).
- Verified: tsc · eslint · stylelint · vitest(11) · build. No browser automation (manual QA).
  Remaining homepage section: §08 FAQ (still the Prompt-01 placeholder).
- **Interpretation flags:** §07 segmented shows the six build categories with **"App" active** (the
  spec said "Internal software" active, which isn't one of the six listed options — mapped to the
  closest for the "scheduling/dispatch app" example). §06's decorative ultramarine on dark ink-soft
  is intentionally subtle. Both worth an owner glance.

## Homepage §04 What We Build + §05 Builder Journey — BUILT (app/_home/build-journey.tsx)
- **§04** asymmetric bento on a 12-col grid (single column <lg): AI Products (7×2 hero cell) +
  Applications/Websites (5 each) + Automation/Enterprise/Dashboards (4 each). Each cell = a real UI
  surface (mist border, paper-raised, one shadow, hover-raise) holding a **miniature live UI
  artifact** in DOM/SVG, clipped at the edge: AI prompt/response + thinking bar + tool chip · phone
  frame w/ list + tab bar · browser chrome + "sagnex.build" wireframe · Trigger→Rule→Action flow w/
  a copper dot traversing · permissions table (one ultramarine-veil row) · 12-bar sparkline w/ one
  copper marker + big number + delta. Artifacts animate ONCE on view (RevealGroup → .reveal-in),
  not on hover. Copy describes what's built, not feelings. No icons/images. Cells ≥220px on mobile.
- **§05** editorial timeline: horizontal zigzag ≥lg (cards alternate above/below a single mist rail
  with 9px SQUARE nodes + ticks), vertical <lg (rail inset 20px left, cards right). **Scroll-linked
  progress** (the defining interaction): `ScrollProgress` sets `--progress` (0→1) as the section
  travels the viewport; CSS draws the ultramarine overlay rail (scaleX/scaleY) and flips each node
  past its `--t` threshold with a copper tick. NOT a pin/hijack — the page never stops scrolling.
  Reduced-motion / no-JS → fully legible static (mist rail, all cards); reduced-motion pins
  progress=1 (fully drawn). Cards float on paper (no borders/fills), copy ≤34ch.
- **Motion: still no Framer Motion.** §05 replaces the spec's `useScroll`+`useTransform` with a
  ~1KB rAF scroll hook (`components/motion/scroll-progress.tsx`) setting a CSS var — identical
  effect, avoids the ~40KB dep (Constitution names Framer Motion; **owner decision pending** whether
  to actually install it). Everything else is CSS (styles/home.css §04/§05 block).
- Verified: tsc · eslint · stylelint · vitest(11) · build. `/` First Load 107 kB (+~280 B, the
  scroll hook). No browser automation (manual visual QA this phase). Remaining: §06 Showcase, §07
  Application Preview, §08 FAQ (still Prompt-01 placeholders). Timeline node/tick/card alignment is
  approximate — likely wants a visual nudge.

## Homepage §02 Why This Program + §03 Who Can Apply — BUILT (app/_home/sections.tsx)
- **§02** quiet editorial: content offset to a 7/12 column starting at col 4 (full width <lg). Custom
  eyebrow with a 40px copper rule; pull-statement (Instrument Serif d2, doubles as the section h2,
  single reveal); two static body paragraphs (17px/1.65 slate, ≤68ch, 24px apart); a 3-cell mono
  fact row with mist vertical rules (staggered reveal). Claims, not stats — no invented numbers.
  No cards/grid/icons. The mist rule above the section is the page-level `<Hairline>`.
- **§03** columns, not cards: separated by 1px mist vertical rules via `::before` (omitted at each
  row start per breakpoint; styles/home.css), responsive 5 / 3+2 / 2-up / stacked. Each: mono index
  01–05 (mirrors the spine), name (Geist 20/500 ink), specific one-liner (15px slate), "usually
  builds" mono line. **Reveal-by-contrast** on hover AND keyboard focus (`:focus-within`): other
  columns' body copy → 60%, 2px ultramarine top bar draws in — pure CSS. Columns are focusable
  (tabIndex=0 + focus ring); `jsx-a11y/no-noninteractive-tabindex` is scope-disabled with a
  justification (keyboard-focus parity is the §03 spec).
- **Reveal-on-view** primitive: `components/motion/reveal.tsx` (`RevealGroup`, client, IO) + CSS in
  `styles/home.css`. Arms the hidden state only when JS is present → content visible without JS /
  for crawlers; reduced-motion → final state. ~180 B added to `/` (still 107 kB First Load).
- Motion is CSS throughout (no Framer Motion). `styles/home.css` uses range-notation media queries
  `(width >= …)` — modern browsers only; older Safari degrades to no column dividers (columns still
  lay out). Verified: tsc · eslint · stylelint · vitest(11) · build. No browser automation (manual
  visual QA this phase). Remaining homepage sections: 04–08 (still Prompt-01 placeholders).

## Homepage §01 Hero — BUILT (app/_home/hero.tsx)
Asymmetric editorial: left 7/12 all type, right 5/12 the visualization frame (sized now → zero
layout shift). Stacks below lg. **Server Component — all motion is CSS (`styles/hero.css`), ZERO
added JS** (Framer Motion would blow the visualization's <8KB budget; CSS covers the orchestrated
entrance, on-mount fills, connector draw, and the ambient loop, all reduced-motion-guarded).
- Type: Eyebrow (copper hairline) · H1 Instrument Serif d1 leading-0.98 · Lede 20px slate 52ch ·
  mono metadata strip with mist dividers (mobile = no-scrollbar horizontal scroll).
- CTAs: primary "Apply to build" (ultramarine fill, paper text, hover darken-6% via color-mix +
  −1px, 150ms, focus ring); secondary "How the program works" (ink text, mist→copper underline
  drawing L→R 180ms via ::after, no button chrome).
- Entrance: one orchestrated rise (eyebrow→H1→subhead→CTAs→metadata), 60ms stagger (inline
  animationDelay), plays once on mount, `prefers-reduced-motion` → final state.
- **Visualization** (decorative, aria-hidden): 3 floating UI panels on a 2D diagonal (no rotation)
  — A Intake record (ultramarine status dot) · B build-scope card (3 fills grow L→R once, 80ms
  stagger) · C deploy strip (copper underline). SVG connector layer beneath: two orthogonal paths
  draw once (dashoffset); the copper 24px ambient dash A→C is the **site's ONLY loop** (stops under
  reduced-motion). Panel hover: −2px + border→ink/20%. <lg: A + C only, stacked, connectors hidden.
- Verified: tsc · eslint · stylelint · vitest(11) · build. NO browser automation (manual visual QA
  this phase). **Connector SVG coordinates are approximate** (decorative) — may want a nudge after
  visual review. Remaining homepage sections 02–08 are still the Prompt-01 placeholders.

## Playwright / E2E — TEMPORARILY REMOVED (owner directive, UI implementation phase)
Playwright and end-to-end testing are **intentionally removed** for now to maximize dev speed while
building the homepage UI. **Planned to be reintroduced before production release**, as a dedicated
testing milestone. During this phase, verification is: `dev` · `build` · `eslint` · `tsc` ·
`stylelint` · `vitest` · `check:contrast` (NO browser automation; visual QA is manual).
- Removed: the empty `e2e/` directory. There was **no** installed Playwright — package.json had no
  `@playwright/test`, no `playwright.config.*`, no Playwright npm scripts, no Playwright CI job, no
  report/results artifacts, no README references. So there was little to remove.
- **Left in place (cannot be removed without breaking a keep):** the lockfile lists `@playwright/test`
  as an **optional peer dependency of Next.js** and `@vitest/browser-playwright` as an **optional peer
  of Vitest** — upstream package metadata, `optional: true`, **not installed** (vitest runs in the
  `node` environment). `pnpm install` regenerates them identically; stripping them would corrupt the
  frozen lockfile that CI relies on.
- `docs/PLAYBOOK.md` retains its milestone DoDs that name Playwright tests (tab-order, deep-link,
  a11y, form-validation) — that IS the reintroduction plan for the future testing milestone; left
  intact deliberately rather than deleting the QA plan.

## THE MANIFEST (Design Constitution / CLAUDE.md) — Prompt 01, visual foundation
New authoritative visual language (supersedes the brass/graphite/Newsreader identity for the
LIGHT theme; dark theme kept as legacy — Constitution defines no dark). Structure/routing/phase/
content architecture UNCHANGED.
- **Tokens:** `styles/tokens/manifest.css` (hex palette — paper/ink/slate/mist/ultramarine/copper +
  `--font-display`→Instrument Serif + ease + one shadow). Light semantic tokens re-pointed to it, so
  header/footer/buttons are porcelain + ultramarine (no brass on the page). Tailwind mirrors names +
  d1/d2/d3/lede sizes + shell(1440) + ease + shadow. `color-no-hex`/`color-hex-length` disabled for
  manifest.css ONLY (Constitution authors in hex; hex banned everywhere else).
- **Contrast gate updated** (`check-contrast.mjs`) to resolve hex → verifies the REAL palette:
  ink 17.5:1, slate 5.78:1, ultramarine button 10.53:1 — 18/18 pass, both themes.
- **Fonts:** Instrument Serif via next/font/google (self-hosted, preload, no FOUT) — no new npm dep.
- **Primitives improved in place:** `Section` (96/160 rhythm + Container + eyebrow node), `Container`
  (1280/1440), `Eyebrow` (mono 11px + 16px copper hairline), `Display` (Instrument Serif d1/d2/d3),
  `Hairline` (1px mist). Legacy props kept as ignored so dev pages still compile.
- **Homepage `app/page.tsx`:** 9 sections in order (Hero + Why/#program · Who/#who · Build/#build ·
  Journey/#journey · Showcase/#showcase [inverted --ink] · Application/#apply · FAQ/#faq + global Footer),
  real eyebrows/H2s/one-line intros. **Index spine** (`components/layout/index-spine.tsx`, CLIENT, IO):
  6 marks fill in on scroll, ≥1280px only, print-hidden, reduced-motion honored.
- Verified: tsc · eslint · stylelint · contrast(18) · vitest(11) · build(14/14, `/`=107 kB). Rendered
  at 1440 + 390 (spine correctly hidden at 390). No new npm dependency. No Framer Motion this prompt.
- **OPEN:** name is still "SGXMeta" in `config/site` (header/footer/title) vs the Constitution's
  "Sagnex" (hero eyebrow) — needs the owner's canonical spelling before it's unified.

> `docs/architecture.md` = full Blueprint v2 (frozen, highest authority). `docs/PLAYBOOK.md` = milestone spec.
> Owner directives: follow Blueprint order exactly; no Card; defer homepage; **separate implementation from
> content** — build everything, bind UI to a typed content layer, leave content empty with TODO markers,
> invent no copy; stop only for external services (APIs/creds/secrets/third-party/payments/deploy/infra).

## Measured framework baseline
`/` First Load JS = **103 kB** (E01). Every budget is a delta against it (§12.1). E02–E06 added **~0 kB**.

## Completed milestones (all verified: tsc · eslint · stylelint · contrast · vitest · build)
- **E01** · Next 15 deploys; guardrails; baseline `41bb5ce`.
- **E02** · OKLCH token ladder, both themes, forced-colors, motion; contrast gate (18 pairs).
- **E03** · Fonts (self-hosted, no CDN); typography; theme provider+toggle (boundary 1/6); CSP nonce + §13.1 headers.
- **E04** · Route Registry (derived RoutePath; compile guards); 7 shells + not-found; sitemap/robots from registry.
- **E05** · Phase machine: env-overridable UTC dates; pure `getProgramPhase` + **11 vitest boundary tests**; `/apply` middleware guard; Deadline/PhaseGate/PhaseAwareCta (RSC). ADR-0008.
- **E06** · Content layer: Zod schemas + typed content modules (**empty, TODO-marked**); `lib/content/` CMS seam; `@next/mdx` wired + `mdx-components.tsx`; legal MDX stubs. No copy invented; build functional with empty content.
- **E07** · Layout primitives (all RSC, 0 kB): `Container` (only h-padding), `Section` (only v-padding, clamp rhythm), `Stack`, `Grid`, `Rule` (hairline component), `MarginRail` (content-first DOM), `PageHeader` (focusable h1); four layout classes (Editorial/Reference/Transactional/Minimal); typography components (Display/Heading[as≠level]/Lede/Text/Mono/Eyebrow/Ordinal/Prose); `Surface` (only bordered container — **no Card**); Tailwind maxWidth tokens; `/dev/layouts` preview.
- **HOMEPAGE DESIGN STANDARD (owner directive 2026-07-14) — applies to every `/` section, always.** The homepage is the highest-fidelity surface. Before a section is marked complete it gets an internal design review: visual hierarchy · type rhythm · whitespace · spacing consistency · editorial balance · responsiveness · accessibility · animation restraint · premium feel. Benchmarked (NOT copied) against Anthropic · Stripe Press · Linear · Apple · South Park Commons — verify the same restraint/craft, don't imitate. **Prefer removing UI over adding; simplify anything that weakens the composition. Never build a section just because it's next in the list.**
- **Homepage — RE-SEQUENCED (owner directive 2026-07-14): incremental visual assembly, architecture UNCHANGED.** The §17 "homepage last (E14)" is a sequencing recommendation; the homepage is assembled early from the already-built proven components (E02–E08), section by section, each visible in the dev server. **Increment 1 COMPLETE — Hero, phase-aware (`app/page.tsx`).** Editorial, rail-off; the *thesis-as-type* (§5.1.1: no image/gradient/decoration). Composition reuses only existing primitives: `EditorialLayout` → `Section rhythm="loose"` → `Eyebrow` (content) / focusable `<h1 id="page-title" tabIndex={-1}>` type-display-1 (PageHeader focus pattern, `max-w-[20ch]` + text-balance) / `Lede` (52ch, content subhead) / actions / metadata. **Phase-aware behaviour (§2.6, no new pattern):** eyebrow+headline+subhead read `getHome().hero[phase]` (empty, TODO); the primary CTA target is chosen by `isApplyOpen(phase)` — Apply→`/apply` while open/closing_soon (secondary quiet Program link alongside), else Program→`/program` as primary (never point at a form that 308s away); the metadata `Deadline` shows opensAt while `announced`, closesAt while applying, nothing once the window passes (no stale date). All CTA labels come from the route registry (config layer, mirrors the Header). No phase copy in the component (Invariant 7). Secondary link now uses `buttonClass('link')` (gains the focus-visible ring the first pass lacked); rhythm is a deliberate scale (eyebrow mb-6 → lede mt-8 → actions mt-10 → metadata mt-8), not flat mt-8. Next increments: Why(build `Proposition`) → Receive(build `DefinitionList`/`Row`) → Timeline(build `Timeline`/`Node`) → FAQ-preview → **E13 Field Manifest** + `ApplicationPreview` → hero motion (Framer Motion, static-first). Footer already global (E08). Verified: tsc · eslint (jsx-a11y strict) · stylelint · contrast(18) · vitest(11) · build all green. `/` First Load JS = **106 kB** — the honest cost of the hero's navigational `<Link>`s (present in the first pass too; the earlier "103 kB" note was the empty-shell figure, not the Link-bearing hero). Within budget; `/` is the one content-bearing route.
- **E08** · Navigation chrome: `Header` (RSC, static, one Apply button), `NavLink` (CLI, **boundary 2**, active state), `MobileMenu` (CLI, **boundary 3**, Radix Dialog full-screen), `Footer`+`FooterColumn` (no newsletter), `SkipToContent`, `ExternalLink`, `RouteAnnouncer` (CLI, focus-to-h1). `ui/button`+`ui/dialog` (stripped Radix, ADR-0003). Nav derives from registry; wired into root layout with skip-link + `<main id="main">`. Functional a11y strings set in `content/ui.ts` (product copy still empty). eslint/tsc/build green, 0 kB delta.

## Client boundaries used
**3 of 6** — `ThemeProvider`, `NavLink`, `MobileMenu`. Remaining: MarginIndex (E09), Accordion (E11), ApplicationForm (E15). (RouteAnnouncer is the separate root-layout client component; not one of the six.)

## Routes
All resolve; registry-driven metadata; dynamic `ƒ` (nonce CSP). `/apply` 308s→`/program` outside open/closing_soon. robots.txt + sitemap.xml static.

## Premium Light Theme (owner directive 2026-07-14) — visual language only, no arch/layout/type/spacing/hierarchy change
Owner: the site felt "too dark, heavy." Fix is a token-level revisual, NOT a rebuild. Changes:
- **Default theme flipped dark→light** (`app/layout.tsx`: `data-theme` + `defaultTheme`). Warm-paper `--surface` (ink-050) is now the first impression; the dark theme is retained in full and reachable via the toggle (`enableSystem` kept). This is THE fix for "too dark."
- **Warm brass primary CTA in BOTH themes** (`semantic.css` light `--accent-bg`: ink-950 → **brass-700**, keeping `--accent-contrast`=ink-050). Overrides C-6/ADR-0007's ink light-button per owner directive; C-6's finding still respected — brass-700 (deeper than the brass-600 that failed) clears the gate at **6.41:1** light / 9.16 dark (re-verified). Header Apply + hero CTA go brass automatically (both read `--accent-bg`).
- **Hero CTA = 56px focal action** (`button.tsx` gains a `size` option; §8.3 reserves 56px for the hero CTA only; hero passes `size:'lg'`). Secondary variant gains `bg-surface-raised` (white in light) per the directive.
- **Footer breathing room** (`footer.tsx`: py-16→py-20, gap-y-12). Header left structural (goes light+brass for free via tokens; not made sticky — would need `scroll-padding-top` for §5.3 FAQ deep-links; deferred as out-of-scope for a visual pass).
- **No shadow / gradient / glow / glass** introduced (§8.3 stylelint bans box-shadow; verified clean). Palette values otherwise untouched (the OKLCH ramp is calibrated + already warm; targets #FAF9F7/#F8F7F4 ≈ ink-050). Bundle unchanged (CSS/token-only + tiny button refactor). Contrast gate: 18/18 both themes.

## Design tokens · Components
E02–E03 tokens (contrast-table all pass; light `--accent`=brass-700, ADR-0007; light `--accent-bg`=brass-700 per Premium Light Theme directive above). Components: `ThemeProvider` (CLI 1/6), `ThemeToggle` (CLI); `Deadline`/`PhaseGate`/`PhaseAwareCta` (RSC, E05); `components/layout/*` + `components/typography/*` + `components/content/surface` (all RSC, E07). **No Card, ever** (§6.4). Note: `boundaries` config disallows cross-subfolder `components→components` imports and is config-protected, so layout components apply typography *classes* directly rather than importing sibling components (pages compose freely via `app→components`).

## Content layer (E06) — typed, EMPTY, TODO-marked
- `content/schema.ts` — Zod schemas + inferred types (ui, home phase-keyed, propositions, timeline, faqItem, legal frontmatter). Text = `z.string()` (empty valid).
- `content/{ui,home,propositions,timeline}.ts` — typed, empty (timeline dates from `programConfig`).
- `content/legal/{terms,privacy}.mdx` — TODO stubs (counsel-provided; CODEOWNERS-protected).
- `lib/content/index.ts` — the CMS seam (`getUi/getHome/getPropositions/getTimeline/getFaqItems`). Components call this, never content modules.
- `mdx-components.tsx` — MDX → `type-*` typography voice. `next.config.ts` — MDX enabled.

## Config · lib · types
`config/{routes,program,site}.ts`; `middleware.ts` (CSP + /apply guard). `lib/{seo,program,utils,content,fonts,observability}`. `types/{routes,program}.ts`.

## Environment variables
`PROGRAM_{OPENS,CLOSES,COHORT_STARTS,DEMO_DAY}_AT` (E05, owner sets real UTC; placeholder 2099 defaults) · `NEXT_PUBLIC_SITE_URL` · `NEXT_PUBLIC_SUPPORT_EMAIL` · `NEXT_PUBLIC_SENTRY_DSN`/`SENTRY_*`.

## Tooling / deps
`vitest` (`pnpm test`); `zod`, `@next/mdx`+MDX stack (E06); `geist`, `next-themes` (E03). All in `package.json` + `pnpm-lock.yaml`.

## Known deviations from architecture (each carries an ADR or owner directive)
- Light `--accent`=brass-700 (§8.1 brass-600 fails contrast). → ADR-0007.
- Routes dynamic (`ƒ`); §12.7 static+revalidate+cron superseded (phase always fresh). → ADR-0002, ADR-0008.
- `RouteDefinition.description` = content seam (E18). Structural.
- `getProgramPhase` post-deadline→`in_review`; `closed` copy-variant deferred. → ADR-0008.
- **Content layer builds with EMPTY content (no hard-fail on missing content)** — owner directive 2026-07-14 (separate implementation from content). Completeness tracked here, not build-enforced. `TODO(content)`/`TODO(legal)` markers throughout `content/`.

## ADRs
0001 frozen arch · 0002 CSP nonce · 0007 light accent · 0008 dynamic supersedes revalidate. (0003 shadcn→E08, 0004 manifest→E13, 0005 OTP→E16, 0006 durable→E17 reserved.)

## Open Blueprint questions (§0.2)
Q1 (SGXMeta = Sagenex; confirm "builder" framing) → copy. Q2 (app sink) → E17. Q3 (dates) → env-driven, owner sets. Q4 (rubric) → E12 copy.

## Next
**E09 — Breadcrumbs & the margin rail** (`Breadcrumb` RSC, one typed `route: RoutePath` prop from registry, per-page; `MarginIndex` CLI **boundary 4**, IntersectionObserver TOC with focus-move; below-lg mono voice persists; `BreadcrumbList` JSON-LD built now, wired E18). Then E10 legal pages (render MDX) → E11 /faq → E12 /program → E13 field manifest → E14 homepage → E15 apply form. External-service seams: E16 (OTP: Upstash/email/SGXMeta lookup) + E17 (durable store) — build typed interfaces, stop at the wire.

## Known lint-config constraints (config-protected — worked around in source, ADR-0003)
- `components → components/ui` is blocked (E01 `boundaries` classifies `components/ui/*` as `components`): nav components inline button classes, use Radix directly, and receive `ThemeToggle` as a prop from the `app/` layer. `features/` and `app/` may still import `ui`, so E15 uses `ui/button`+`ui/dialog` normally.
- `@/icons/*` **and** `lucide-react` are both banned by `no-restricted-imports`: SVG marks are inlined at call sites. The `icons/*.tsx` files are now dead (removable); `lucide-react` is unused (removable).
