# SGXMeta Builder Program — Architecture Blueprint **v2**

**Status:** Post-ARB. Incorporates 4 blockers, 11 majors, 15 minors.
**Supersedes:** Blueprint v1. Read this one.
**Rule:** nothing is built until this is approved. No code exists yet.

---

## Changelog — what v2 changes and why

| # | Change | Cause |
|---|---|---|
| **C-1** | **Program Phase is now a first-class architectural primitive.** The site is a function of time. | B-1 |
| **C-2** | **Breadcrumbs are per-page Server Components taking one typed `RoutePath` prop.** The v1 "zero props / `usePathname` in an RSC" design was not implementable. | B-2 |
| **C-3** | **All budgets are deltas over a measured framework baseline**, established on an empty deploy at M1. The 60 KB figure is withdrawn. | B-3 |
| **C-4** | **Durable-write-first application pipeline.** The site owns the commit point. Downstream delivery is async and retryable. | B-4 |
| **C-5** | **Field Manifest** — one file generates the Zod schema, the form, and the homepage preview. | M-1 |
| **C-6** | **Contrast is computed in CI, not asserted.** `--text-muted` now diverges by theme. | M-2 |
| **C-7** | **`forced-colors` is a designed mode**, not an afterthought. | M-3 |
| **C-8** | **The header utility bar is deleted.** | M-4 |
| **C-9** | **Client *boundaries* (6) and bytes replace the fictional "12 client components."** | M-5 |
| **C-10** | **MDX for prose content**, TS for structured content, `CODEOWNERS` on legal. | M-6 |
| **C-11** | **Eligibility is never revealed on an unverified path.** | M-7 |
| **C-12** | **Four layout classes.** `Minimal` added; the rail is a prop of `Editorial`. | M-9 |
| **C-13** | **Observability, error monitoring, and a named DX stack.** | M-11 |
| **C-14** | Fifteen minors: timezone-aware dates, code-point counting, no name regex, Newsreader Italic on Reference routes, TOC semantics + DOM order, no icon barrel, UI string catalogue, `/program/[cohort]` archives, duplicate-application rule, `<noscript>`, GDPR deletion, honest type scale. | N-1…N-15 |

**Nothing from v1 was removed except the header utility bar.**

---

## 00. Assumptions, Open Questions, Decisions

### 00.1 Assumptions

| ID | Assumption | Blast radius |
|----|-----------|--------------|
| A-1 | SGXMeta is an existing product; "existing user" is verifiable server-side by email. | Load-bearing for §13 |
| A-2 | The program is **cohort-based and time-boxed**. *(No longer an assumption in the architecture — it is now modelled explicitly. See §2.6.)* | — |
| A-3 | No editorial team. Content ships with code, in git. | Low |
| A-4 | **Application volume is spiky, not smooth.** The launch email hits the whole user base at once. Peak, not mean, is the design target. | Revised upward from v1's "hundreds"; drives §13.5 and §12.7 |
| A-5 | No user accounts or sessions on this site at v1. | Drives §5.4 |
| A-6 | Legal copy comes from counsel as a redline, not from engineering. | Drives §7 (MDX) |

### 00.2 Open questions — **owners and deadlines, or M1 does not start**

| # | Question | Owner | Needed by |
|---|---|---|---|
| 1 | What does SGXMeta do? (Affects every word; affects no structure.) | Product | M2 |
| 2 | Where do applications ultimately land? | Backend | **M10** — *and no longer blocks anything before it, because of C-4* |
| 3 | Exact phase dates, in UTC. | Program lead | M3 |
| 4 | Who reads applications, on what rubric? (It gets published — §5.2.) | Program lead | M15 |

### 00.3 Decisions

| # | Decision | § |
|---|---|---|
| D-1 | Route Registry is the single source of truth for nav, breadcrumbs, metadata, sitemap, JSON-LD. | 3.4 |
| D-2 | **Program Phase machine** drives content, CTAs, metadata, and caching. | 2.6 |
| D-3 | **Field Manifest** generates schema + form + preview. | 5.4 |
| D-4 | Eligibility via **verified-email OTP**, not auth, not attestation, not CAPTCHA. | 5.4 |
| D-5 | **Durable-write-first** submission. The proposal is safe before anything else happens. | 5.4 |
| D-6 | Framer Motion admitted under a constitution, with a measured kill-switch at M12. | 8.8 |
| D-7 | shadcn/ui admitted as **Radix behaviour only**; its visual layer is stripped on entry. | 20 |
| D-8 | Dark-first, with a **designed** light theme. | 8.1 |
| D-9 | Prose content is **MDX**; structured content is **TS**. Both Zod-validated. | 7 |
| D-10 | Budgets are **deltas over a measured baseline**. | 12.1 |

---

## 01. Executive Summary

A six-route site for a selective, cohort-based program open **only to existing SGXMeta users**. Its job: make a small number of the right people apply, and make everyone else understand why they were not invited.

There is no top-of-funnel. The audience is already inside the product. Every decision in this document follows from that, and any decision that does not is wrong.

### Goals

| # | Goal |
|---|---|
| G-1 | Communicate selectivity without shouting it. |
| G-2 | Let a qualified builder decide, in one sitting, with no sales call. |
| G-3 | Convert decided applicants with zero friction — and **never lose their work**. |
| G-4 | Filter unqualified applicants *before* they submit, not after. |
| G-5 | **Be correct at every point in the program's lifecycle**, not just on launch day. |
| G-6 | Ship a codebase where adding a route touches three files. |

*(G-5 is new. It is the finding that most embarrassed v1: a site that is right on 13 March and lying on 15 March is not a premium site. It is an unmaintained one.)*

### Success metrics

**Primary** — Qualified application rate **≥ 60%** · Start→submit **≥ 65%** · p50 time-to-submit **≤ 9 min** · **Proposal loss rate: 0. Not a target. An invariant.**

**Secondary** — `/` → `/apply` **≥ 12%** · OTP-stage abandonment **< 5%** (breach → the gate is removed; pre-committed, §20) · per-field abandonment **< 8%**.

**Engineering** — LCP ≤ 1.8 s · INP ≤ 200 ms · CLS ≤ 0.05 (all p75, mid-tier Android, throttled 4G) · **JS delta over baseline: ≤ 15 kB on `/`, ≤ 45 kB on `/apply`** · zero axe violations · zero contrast failures (computed, §8.1).

### Non-goals

Not a marketing site for the product · not a blog · not authenticated · not internationalised at v1 (but not *blocked* from it) · not CMS-backed · not animated · **no manufactured urgency** — the deadline is a fact, and facts do not need a countdown timer.

---

## 02. Product Vision

### 02.1 Who this is for

**The already-convinced builder.** Uses SGXMeta weekly. Has already built something with it, probably unsanctioned. Arrives with three questions and no patience: *Am I eligible? What do I get? What does it cost me?* Reads for four minutes with eleven tabs open. **Design for density, not persuasion.**

**The internal champion.** Pastes the link into Slack. Needs the OG image and the first paragraph to survive being seen alone.

**The evaluator.** A partner or investor who will never apply and is judging the *craft*. This persona is why the typography budget exists.

### 02.2 Who this is not for

Non-users (the honest outcome is *"here is the product; come back when you've built something"*) · job seekers · investors · generic search traffic.

### 02.3 Journeys

| | Path | Design consequence |
|---|---|---|
| **J-1 Decided** | entry → `/` → `/apply` → submit | Apply is one click from anywhere. No detour through `/program`. |
| **J-2 Deliberate** | `/` → `/program` → `/faq` → `/apply` | `/program` must be *complete*. There is no sales call to fill the gaps. |
| **J-3 Sceptic** | `/` → `/faq` → `/terms` → apply or leave | **Legal pages are conversion surfaces.** Same typography. Same care. |
| **J-4 Returning** | `/apply` → draft restored | Persisted, versioned, restored with an explicit notice. Never silently. |
| **J-5 Late** *(new)* | arrives after the deadline | **Designed, not defaulted.** See §2.6. |

### 02.4 Conversions

**P0** application submitted · **P1** application started · **P2** `/apply` reached · **P3** program comprehension.

One primary CTA on the entire site, with one label, everywhere: **"Apply to the program."** It changes only with phase (§2.6). An action keeps its name through the whole flow: the button says *Apply*, the page says *Application received*.

### 02.5 Future scalability

| Future | Enabled by |
|---|---|
| Second cohort | Phase machine + `/program/[cohort]` archives |
| Builder showcase | Content layer is a repository interface, not JSX |
| Application status lookup | The verified-email primitive already exists |
| Light/print theme | Three-tier tokens |
| i18n | Content is data; **UI strings are data too** (C-14) |
| A CMS | Loaders in `lib/content/` are the seam |

---

### 02.6 **Program Phase — the model v1 was missing** *(B-1)*

The program is a thing that happens **in time**. The site must be a function of that time. This is now a first-class primitive, defined once, in `config/program.ts`, as a list of UTC instants:

```
announced → open → closing_soon → closed → in_review → cohort_active → complete
```

| Phase | Trigger | Hero says | Primary CTA | `/apply` | Timeline |
|---|---|---|---|---|---|
| `announced` | before `opensAt` | "Applications open 3 March." | **Get notified** (or none) | Renders a preview + open date. Form disabled. | Node 1 upcoming |
| `open` | `opensAt` | "Applications close 14 March, 23:59 UTC." | **Apply to the program** | Live | Node 1 current |
| `closing_soon` | `closesAt − 72h` | Same, with the deadline in *the visitor's local time*, stated plainly. **No countdown clock.** | Apply | Live | Node 1 current |
| `closed` | `closesAt` | "Applications for Cohort 01 are closed." | **Tell me about Cohort 02** | **Redirects to `/program`** (308) | Node 2 current |
| `in_review` | `closesAt` | "We're reading 400 applications. Decisions by 4 April." | none | redirect | Node 3 current |
| `cohort_active` | `cohortStartsAt` | "Cohort 01 is building." | none | redirect | Node 4 current |
| `complete` | `demoDayAt` | Links to the builders. | **Cohort 02 opens in the autumn** | redirect | complete |

**Architectural consequences — these are the point:**

1. **`getProgramPhase(now)` is a pure function** of the config and a timestamp. It is unit-tested against every boundary, including the millisecond either side of each one.
2. **Every phase-dependent string lives in the content layer, keyed by phase.** No component contains an `if (phase === ...)` that produces copy. Components take content; the loader takes the phase.
3. **`/apply` is guarded at the route level.** Outside `open` / `closing_soon` it 308s to `/program`. A late applicant is never allowed to write 1,200 words into a form that will reject them — **the cruellest possible failure, and the default one.**
4. **Metadata is phase-aware.** The OG image and description change with phase, because a link shared in April should not promise applications that closed in March.
5. **Caching must express this** (§12.7). This is the constraint that broke v1's `revalidate: false`.
6. **Dates are UTC instants, rendered in the visitor's local timezone, with the zone named** (N-8). The deadline is never an ambiguous date string.

*This is the single largest addition in v2. It is what turns a launch-day website into a product.*

---

## 03. Information Architecture

### 03.1 Sitemap

```
/                          Landing              index   1.0
├── /program               Program details      index   0.9
│   └── /program/[cohort]  Archived cohort      index   0.4   (v1.1 — routing reserved now)
├── /apply                 Application          index   0.9   (phase-guarded)
│   └── /apply/submitted   Confirmation         noindex       (state-guarded)
├── /faq                   FAQ                  index   0.7
├── /privacy               Privacy              index   0.3
├── /terms                 Terms                index   0.3
└── /404                   Not found            noindex
```

`/program/[cohort]` replaces v1's `/cohort/[year]` (N-11). An archived cohort **is** a program page; it is not a new noun. This keeps the content model singular and the breadcrumb trail honest (`Home / Program / Cohort 01`), which is also the reason `breadcrumbTrail` was designed as an array from day one.

### 03.2 Layout classes — **four, not three** *(M-9)*

A route inherits a class. A route never invents a layout. v1 broke this rule on the page it wrote it.

| Class | Routes | Layout |
|---|---|---|
| **Editorial** | `/` (rail **off**), `/program` (rail **on**) | Wide content column; optional margin rail |
| **Reference** | `/faq`, `/privacy`, `/terms` | Prose column, 66 ch, rail on |
| **Transactional** | `/apply` | Single 560 px column, reduced chrome |
| **Minimal** | `/404`, `/apply/submitted` | Centred statement, no rail, no nav links |

The rail is a **prop of Editorial**, not a separate class. That is what the homepage always was; v1 just did not say so.

### 03.3 Navigation model

Global: **Program · FAQ · [Apply]**. Three items. Privacy and Terms are footer-only. The wordmark goes home.
Contextual: a breadcrumb on every non-home route except `/apply/submitted` (N-9 — a breadcrumb there is an invitation to resubmit).
Terminal: every route ends in one deliberate next action. No dead ends.

Three nav items is a **promise about the size of the decision**. Six would say *"there is a lot to work out here."*

### 03.4 The Route Registry (D-1)

Every route declared once, in `config/routes.ts`:

```
RouteDefinition {
  path             '/program'
  label            'Program'
  title            'The Builder Program'
  description      (phase) => string        ← now a function of phase (C-1)
  class            'editorial'
  rail             true
  inPrimaryNav     true
  inFooterNav      false
  breadcrumbTrail  RoutePath[]              ← ['/'] today; ['/', '/program'] for archives
  phaseGuard?      ProgramPhase[]           ← which phases this route is reachable in
  sitemap          { include, priority, changeFrequency }
  robots           { index, follow }
  og               { variant }
}
```

**Seven consumers, and nothing else may hardcode a route:** primary nav · mobile menu · breadcrumbs · `generateMetadata` · `sitemap.ts` · `robots.ts` · `BreadcrumbList` JSON-LD.

`RoutePath` is a union type derived from the registry keys. **A wrong path is a type error, not a 404 discovered in production.**

Lint: string literals matching `^/(program|apply|faq|privacy|terms)` are banned outside `config/`.

---

## 04. Navigation Strategy

### 04.1 Desktop

A single 64 px header row, aligned to the page grid — the nav is *part of* the page, not chrome floating above it.

```
  SGXMeta / Builders            Program    FAQ         Apply →
```

- **Static. Not sticky. It does not follow you.** *(C-8 — the v1 scroll-reveal utility bar is deleted.)* It contradicted the site's own ban on nagging, it re-materialised with *different* contents (disorienting), and it cost a scroll listener and a client boundary to duplicate a CTA that already sits at the bottom of every route. The board was unanimous.
- No shadow. No blur. No border.
- **Exactly one button on the site, forever.** The moment a second appears, the first stops meaning anything.
- No dropdowns. With three items, a dropdown would be an admission of a failed IA.

### 04.2 Mobile

Wordmark · **Apply** (always visible, compact) · menu trigger.

**Apply never hides behind the hamburger.** Burying the P0 conversion behind an interaction costs ~30% of mobile conversions. Not a debate.

The menu is a **full-screen panel** (Radix `Dialog` — focus trap, scroll lock, `Escape`, `aria-modal`, focus restoration, all correct and all free), not a drawer. With three links, a drawer is fussy machinery for very little content. Links set at 32 px in the display face. Contains: Program · FAQ · rule · Privacy · Terms · theme toggle — so a mobile user never scrolls 2,000 px to find the Terms.

### 04.3 Breadcrumbs — corrected *(B-2)*

**v1 was wrong.** It specified an RSC with zero props deriving its trail from `usePathname()`. `usePathname` is a client hook; an RSC cannot call it. And a client breadcrumb in the root layout would go stale anyway, because **a shared layout does not re-render on navigation within its segment.**

**v2:**

```
Server Component. One prop.   <Breadcrumb route="/program" />
                              route: RoutePath   ← union type from the registry
```

Rendered **per page**, not in the layout. The trail is looked up in the registry. A wrong value is a **compile error** — which is a strictly stronger guarantee than "zero props" ever was. v1 chose elegance over correctness; the correct version turns out to be more elegant.

**Semantics, every variant, non-negotiable:**
```
<nav aria-label="Breadcrumb">
  <ol>
    <li><a href="/">Home</a></li>
    <li><a href="/program" aria-current="page">Program</a></li>
  </ol>
</nav>
```
Separator is a CSS `::before` on `li + li` — decorative separators are never announced. Type: 13 px minimum (N-3), mono, uppercase, `--text-secondary`, current crumb `--text-primary`. **Not `--text-muted`** — a 4.0:1 link is not a link.

### 04.4 The margin rail — the signature, corrected

The rail (≥1024 px) carries, in mono:

```
   ┌──────────────┐  ┌──────────────────────────────────┐
   │ HOME         │  │  The Builder                     │
   │  ↳ PROGRAM   │  │  Program                         │
   │ ─────────    │  │                                  │
   │ 01 ELIGIBILITY  │  Twelve weeks. Twelve builders.  │
   │ 02 STRUCTURE │  │                                  │
   │ 03 SUPPORT   │  │  § 01 — Eligibility              │
   │ 04 TERMS     │  │  ...                             │
   └──────────────┘  └──────────────────────────────────┘
```

It is **breadcrumb + table of contents + reading position**, in one piece of typography, and it is made of *information*, not decoration. It descends from the marginalia of a printed technical manual, which is exactly this program's register.

**Corrections from review:**
- **It is a table of contents. Call it one.** `<nav aria-label="On this page">` with real links (N-4). v1's "never announces itself as navigation-critical" was a non-decision dressed as restraint.
- **DOM order: content first, rail second**, positioned by CSS grid (N-4). As v1 specified it, every keyboard user tabbed through the entire TOC before reaching the `<h1>`.
- Activating a section link **moves focus to the section heading** (`tabIndex={-1}`), not just the scroll position.
- **Below `lg` the voice persists, only the geometry changes** *(v1's §20 R-1, now normative):* the breadcrumb renders horizontally in the same wide-tracked mono, and **each section's mono eyebrow carries its ordinal** (`§ 02 — STRUCTURE`). The identity is not desktop-only.
- `/apply` and Minimal routes get no rail. A form should have exactly one thing to look at.

### 04.5 Active states — two channels, always

| State | Colour | + |
|---|---|---|
| Nav link, current | accent | underline + `aria-current="page"` |
| Nav link, hover | opacity 0.7 → 1 | 120 ms |
| Focus | 2 px accent ring, 2 px offset | identical everywhere on the site |
| Rail section, in view | accent | 1 px rule + `aria-current` |
| Apply, on `/apply` | renders as **text, not a button** | never offer a button to where you already are |

### 04.6 Route transitions

**No JS page transitions.** A cross-fade requires a client layout, delays paint, and feels premium on a 1 Gbps demo and broken on 4G. Next already streams; the fastest transition is the one you cannot perceive.

What ships instead:
- `<Link>` prefetch on viewport entry.
- `loading.tsx` per layout class: **the page's own skeleton, not a spinner.** Header and rail paint instantly; only the content column is skeletal. CLS ≈ 0 because the space is already reserved.
- **A route announcer + focus manager** (client, in the root layout, ~20 lines): on navigation, focus moves to the new `<h1>` and a polite live region announces the route. Without this, keyboard and screen-reader users are stranded in a fresh DOM with no idea what happened. **This is the actual route-transition work, and it is an accessibility feature.**
- View Transitions API: flagged for v1.1, CSS-only, zero JS.

---

## 05. Page Architecture

### 05.1 `/` — Landing

**Purpose:** answer *"is this for me?"* in 40 seconds, then route correctly. A homepage that converts *everyone* to `/apply` has failed G-4 — it has only moved the filtering cost onto the reviewers.

**Psychology:** pre-warmed but sceptical. Not curious — *evaluating whether this is worth their time*. Persuasion reads as noise and reduces trust. **Compression, not seduction.**

**Layout:** Editorial, rail off. Sections separated by whitespace and hairlines — **never by background-colour bands**, which are the signature of the startup landing page this brief rejects.

**Seven sections. Exactly. Per brief.**

**1 · Hero — the thesis.** No image. No gradient. No dashboard mockup. In a program about building, the most characteristic artifact in the subject's world is **a clear statement of terms**, so the hero *is* the terms, set as type.

```
   BUILDER PROGRAM · COHORT 01 · APPLICATIONS OPEN      ← mono eyebrow, phase-driven
   ─────────────────────────────────────────
   For the people
   already building
   on SGXMeta.                                          ← Newsreader, clamp(40 → 88px)

   Twelve weeks of funding, infrastructure, and
   direct access to the team that builds SGXMeta.
   Twelve builders. By application only.                ← 52ch max

   [ Apply to the program ]   Read the program details →

   Applications close 14 March, 23:59 UTC              ← rendered in the visitor's local zone
   (11:59pm your time, 14 March).                         Fact. Not urgency. No clock.
```

The **only** orchestrated motion on the site: eyebrow → headline lines → subhead → actions rise 8 px and fade over 400 ms, 60 ms stagger, once per session, reduced-motion respected. It reads as a page being *typeset*, not as a page performing.

Every string here is **phase-keyed** (§2.6).

**2 · Why this program.** Three propositions. Three columns → one on mobile. **No cards.** Mono ordinal, display heading, three lines of body. Whitespace does the grouping. This is the section where every other site reaches for a card, and refusing to is what separates this from a template.

**3 · What builders receive.** A **definition list**, not a feature grid. Term / value, hairline-separated. A number for the funding. A name and role for the mentorship. **Vagueness here reads as "there is nothing here,"** and this audience reads vagueness instantly.

**4 · Timeline.** Five nodes: open → close → interviews → cohort begins → demo day. **The only place numbered markers are earned**, because this is the only content that is genuinely a sequence. Node state is derived from the phase machine — past muted, current in brass with `aria-current="step"`, future outlined. Every node has an absolute date, in local time.

**5 · Application preview — the anxiety-killer.** Shows, statically, **exactly what the form asks**: every question, every limit, every requirement, and the honest line *"Most applications take about eight minutes."*

It is **generated from the Field Manifest** (§5.4), so it cannot lie about the form. *(In v1 it "imported the schema," which does not contain question text — the preview would have re-declared everything and drifted on the first change. M-1.)*

This section is a deliberate investment. The largest source of drop-off on a selective application is not the form; it is the **fear** of the form. And it serves G-4: someone who reads *"a link to something you have built with SGXMeta"* and has nothing to link **self-selects out before consuming reviewer time.** The filter is the feature.

**6 · FAQ.** The five highest-anxiety questions only: eligibility, cost, IP, time, what if I'm not selected. Terminal link to `/faq`. If it grows past five, `/program` has failed.

**7 · Footer.**

### 05.2 `/program`

**Purpose:** the complete, unsummarised truth. It replaces the sales call that does not exist.

**Psychology:** this person is **hunting for what you are hiding.** The only winning move is to hide nothing, and to put the least flattering facts in the largest type. *"Ten hours a week. We accept about one in twenty."* builds more trust than any polished paragraph, because it proves you are not selling.

**Business goal:** conversion **quality**. This page should *reduce* raw volume and *increase* qualified volume. **If volume does not drop, the page is not honest enough.**

**Layout:** Editorial, rail on. `§` ordinals in the margin.

**Sections:** Overview · Eligibility (a checklist the reader can self-audit against) · Structure, week by week · What we provide (in full, with numbers) · What we ask (the honest cost) · **Selection process — the rubric, published** (the strongest trust signal available to a selective program) · Terms in plain English → `/terms` · Apply.

### 05.3 `/faq`

**Layout:** Reference, 66 ch, rail on. Four groups: Eligibility · The program · Money & IP · After.

- **All items closed on load.** An open-by-default first item is a tic that teaches nothing.
- **Stable `id`s and deep-linking** (`/faq#can-i-apply-with-a-team` opens and scrolls). This is what makes an FAQ *linkable in a support reply* — the difference between an FAQ that reduces support load and one that merely exists. It is also what makes the `FAQPage` schema honest.
- Accordion height via **CSS `grid-template-rows: 0fr → 1fr`**, not Framer Motion (§8.8).
- **Every answer is complete on its own.** *"See the program page"* is not an answer; it is a redirect.

### 05.4 `/apply` — the highest-stakes route

Everything else on the site is in service of this.

**Psychology:** they have *decided*. Every friction is now read as a reason to stop. A validation error that fires while they are still typing is a small betrayal. And this is the moment they feel most judged — so the form's tone must be **calm, precise, and low-stakes.**

**Layout:** Transactional. **560 px, centred.** Reduced header: wordmark + breadcrumb only — **no nav links, no Apply button. Never offer an escape hatch from the conversion you asked for.** Nothing on this page competes with the form.

**Phase guard:** outside `open`/`closing_soon`, a 308 to `/program`. **Nobody ever writes 1,200 words into a form that will reject them for arriving late** — the cruellest possible failure, and the default one.

---

#### The Field Manifest *(C-5 / M-1)*

One file, `features/application/fields.ts`. Everything downstream is **derived**:

```
FieldDefinition {
  id            'proposal'
  step          3
  label         'What would you build?'
  help          'Be specific. We read this one closely.'
  type          'textarea'
  limit         1200            ← counted in CODE POINTS, not UTF-16 units (N-5)
  rows          8
  required      true
  autoComplete  'off'
}
```

Derived from it, with **no second declaration anywhere**:
- the **Zod schema** (server + client)
- the **rendered form**
- the **homepage Application Preview**
- the **confirmation email's copy of the application**
- the field-level analytics event names

Adding a question is one entry in one file. Everything that must know about it, knows.

---

**Three steps, one page.** Not a routed wizard (breaks the back button, breaks autofill, breaks "let me scroll up and check what I wrote"). Not a 14-field wall (visually terrifying). Three fieldsets, mono ordinals in the margin, a persistent progress indicator. The applicant can see the whole shape of the task from the start — which is exactly what the homepage preview promised, and this page must keep the promise.

| Step | Fields |
|---|---|
| **01 · You** | Name · SGXMeta account email · Location · Link |
| **02 · What you have built** | Link · What it does (600) · Your role (600) |
| **03 · What you would build** | Proposal (1,200) · What you need from us (600) · Hours per week |

**Validation policy — where forms are won:**
- **Validate on blur. Never on change** — for a field not yet completed. Nobody should be told their email is invalid while they are typing the `@`.
- **Re-validate on change *after* a field has errored**, so the error clears the instant it is fixed. This asymmetry is the whole craft.
- **Never regex-validate a name** (N-6). `min(1).max(120)`, and nothing else, forever. Apostrophes, hyphens, mononyms, and non-Latin scripts are people, not edge cases.
- Email is validated by **sending to it**, not by a regex that rejects valid addresses.
- Character countdown appears **only past 80% of the limit** — a counter that watches you from the first keystroke is anxiety, not information. It announces at 80% and at the limit, **not on every keystroke** (an unthrottled live region on a textarea is genuinely hostile).
- Errors say what is wrong **and how to fix it**, in the interface's voice, and never apologise: *"Enter the email on your SGXMeta account."* Not *"Oops!"*
- On failed submit: focus to the first invalid field, count announced in a live region.
- **One Zod schema, derived from the manifest, imported by client and server.** Client validation is UX. **Server validation is the gate**, and the server re-parses unconditionally.

**Persistence.** Debounced 500 ms to `localStorage`, versioned key. On mount, restore with a **dismissible notice** — *"Restored your draft from 2 April. Start over."* Never silently. Disclosed in the privacy policy, because it is PII on a possibly-shared machine.

**`<noscript>`** (N-10): an honest message and a support email. Not a broken form.

---

#### Eligibility (D-4) — and why we are not building auth

| Option | Verdict |
|---|---|
| **Self-attestation** ("I am an SGXMeta user" ☑) | **Rejected.** Zero enforcement, invites low-quality volume, harms G-4 — and worst of all, *it tells the applicant the exclusivity is theatre.* An exclusivity claim you do not enforce is one you have admitted is false. |
| **Full SSO** | **Rejected for v1.** Correct, but converts a static site into an authenticated application, and gates the page *before* commitment, which costs conversions. Right for v2 if volume demands it. |
| **Verified-email submission (OTP)** | **Selected.** |

The form is public and fillable by anyone. **Submission** requires a 6-digit code sent to the SGXMeta account email, checked server-side against the SGXMeta user table.

It enforces eligibility (you must control an inbox belonging to a real account) while keeping the page public, static, prefetchable, and indexable. Friction lands **after** commitment, not before. **No session, no cookie, no auth provider** — a hashed, single-use, rate-limited code in Redis with a 10-minute TTL. And it **replaces CAPTCHA entirely** (§13.5).

**Hardened after review:**
1. **The code is sent when the applicant reaches Step 3**, not when they press submit. By the time they finish writing, it is already in their inbox. Free, and it removes most of the perceived latency.
2. **The form is never discarded** on OTP failure. Resend available. 10-minute window, one-click extension.
3. **Deliverability is a launch blocker:** SPF, DKIM, DMARC, dedicated sending subdomain, plain-text-first email, tested against Gmail, Outlook, Proton, and a corporate Exchange filter *before* launch.
4. **The escape hatch, corrected** *(C-11 / M-7)*: if the code does not arrive in 90 seconds, the applicant may submit anyway. The application is **durably stored** and flagged `unverified`. But — and v1 got this catastrophically wrong — **eligibility is never revealed on an unverified path.** The unverified submitter sees a neutral receipt. The eligibility answer is delivered **by email, to the address in question, and nowhere else.**

   *Why this matters:* v1's ineligible-user message (*"We could not find an SGXMeta account for this email"*) combined with an unverified submission path would have handed an attacker an **unauthenticated user-enumeration oracle against the entire SGXMeta customer base.** The fix that protected the applicant destroyed the control that protected everyone else. Both promises are now kept at once, and the message that converts a rejection into a product signup still exists — it just arrives in an inbox the recipient has proven they own.

5. **Pre-committed kill-switch:** if OTP-stage abandonment exceeds **5%**, the gate is removed and eligibility moves to manual triage. The decision is bound to a number *now*, so nobody has to defend their ego in a meeting three weeks after launch.

---

#### Submission — durable-write-first *(C-4 / B-4)*

v1 promised *"we never lose a proposal"* and backed it with a single `save()` call to an unspecified downstream. That is not a guarantee; it is a hope.

```
  submit
    → Zod parse (server, unconditional)
    → rate limit + honeypot + timing
    → OTP verify (or flag unverified)
    → ▓▓ DURABLE APPEND ▓▓  ← THE COMMIT POINT. Owned by us. Cannot be down for someone else's reason.
    → return receipt + redirect(/apply/submitted)

  async, after the response, retryable, idempotent:
    → deliver to ApplicationSink (internal API / DB / ATS)
    → send confirmation email, WITH A FULL COPY OF THE APPLICATION
    → emit analytics
```

- **The commit point is a durable append the site controls.** Downstream delivery is asynchronous and retryable and **cannot fail the user's request.** Open Question 2 ("where do applications land?") no longer blocks anything before M10, which is itself a benefit of the seam.
- **Idempotency key** = client-generated `submissionId` (UUID). Prevents the impatient double-click, which causes far more duplicate records than any attacker.
- **One application per verified email per cohort** (N-8). A second attempt shows the first one's date and reference ID rather than an error.
- **The confirmation email contains a full copy of the application.** The applicant cannot edit after submitting — so the form says so, plainly, *before* they submit, and we hand them their own words back.
- Failure states are **designed, not defaulted**: network failure preserves every keystroke; server failure shows a real error and a real support address and **does not clear the form.**

### 05.5 `/apply/submitted`

Minimal class. A page, not a toast — post-commitment deserves room. Carries: confirmation · reference ID · **the exact date they will hear back** · what the review involves · one link to `/program`. **No breadcrumb** (N-9). State-guarded; direct navigation redirects to `/apply`. `noindex`.

### 05.6 `/privacy`, `/terms`

Reference class. 66 ch. `§` numbering in the rail. `Last updated` in mono. A **plain-English summary** above the legal text, explicitly labelled as not a substitute for it.

Almost nobody reads these. But the **sceptic** does, and the sceptic is the high-signal builder we most want. Terms set in the same typography as the rest of the site tells that person something no marketing copy can: *these people are the same on the inside as on the outside.*

Authored in **MDX** (C-10). Counsel sends a redline; the diff is reviewable; `CODEOWNERS` requires a legal reviewer. **A 3,000-word contract inside a TypeScript template literal**, as v1 specified, is a maintainability failure with a legal department attached.

### 05.7 `/404`

Minimal. Mono `404`, one line of what happened, three links: Home · Program · Apply. `noindex`. **No joke, no illustration, no 404-themed animation** — cleverness is a tax on someone who is already annoyed.

---

## 06. Component Architecture

Three tiers. **Import direction is enforced by `eslint-plugin-boundaries` in CI**, because ninety percent of front-end rot is an import that points the wrong way, and guidelines lose to deadlines while build failures do not.

```
   ui/          Primitives. Know nothing about SGXMeta. Liftable into any project.
                        ↑
   components/  Compositions. Know the design language, not the business.
                        ↑
   features/    Domain modules. Know their own domain, nothing about each other.
```

### 06.1 Client boundaries — the honest accounting *(C-9 / M-5)*

v1 claimed *"12 client components."* Counting its own inventory yields ~25. The number was chosen because it sounded good.

**Component count is the wrong metric.** Thirteen client components *inside* one `ApplicationForm` boundary cost almost nothing extra; one misplaced `'use client'` at the top of a layout costs everything. What matters is **boundaries and bytes.**

**There are six client boundaries on this site:**

| # | Boundary | Why |
|---|---|---|
| 1 | `ThemeToggle` | `useTheme` |
| 2 | `MobileMenu` | Radix Dialog |
| 3 | `NavLink` | `usePathname` for active state |
| 4 | `Accordion` | Radix, per-item |
| 5 | `MarginIndex` | IntersectionObserver |
| 6 | `ApplicationForm` | RHF + the whole form subtree |
| — | ~~`HeaderUtilityBar`~~ | **Deleted (C-8)** |

Plus `RouteAnnouncer` in the root layout (~20 lines, no dependencies).

**Every boundary is a leaf.** The header is a Server Component that renders a client `MobileMenu` *island*; it is not a Client Component that happens to render a header. That distinction is the difference between an architecture that stays fast and one that decays. `'use client'` requires a one-line justification comment, and adding a seventh boundary requires an ADR.

### 06.2 Layout

`Container` (**the only component allowed to set horizontal padding** — one place to change page margins, forever) · `Section` (**the only component allowed to set vertical section padding**) · `Stack` · `Grid` · `Rule` (the hairline — a component, not an `<hr className>`, because it is a brand element appearing in ~40 places and it must be identical in all of them) · `MarginRail` · `PageHeader` (breadcrumb + eyebrow + H1 + lede; guarantees the H1 is focusable for route-change focus management) · `EditorialLayout` · `ReferenceLayout` · `TransactionalLayout` · `MinimalLayout`.

### 06.3 Navigation

`Header` · `NavLink` (CLI) · `MobileMenu` (CLI) · `Breadcrumb` (**RSC, one typed prop**) · `MarginIndex` (CLI, `<nav aria-label="On this page">`) · `Footer` · `ExternalLink` (adds `rel`, plus a visible *and* accessible external indicator) · `SkipToContent` · `RouteAnnouncer` (CLI).

### 06.4 There are no cards

This section exists only to say so, because *"add a Card component"* is the first thing that will happen if it is not written down.

| Instead | Replaces |
|---|---|
| `Proposition` | the "why" card — ordinal, heading, body. No border, no fill, no shadow. |
| `DefinitionRow` | the feature card — term / value, hairline-separated. |
| `TimelineNode` | the step card. |
| `Surface` | **the only bordered container**, permitted in exactly three places: the draft notice, the error state, the Terms summary. **Lint-allowlisted by file path** (N-7) — v1 called this "restricted by code-review justification," which is an unenforceable social rule in a document that elsewhere insists rules must be machine-enforced. |

A card is a **container of last resort** — what you reach for when whitespace and typography have failed to create the grouping. On this site, whitespace and typography *are* the product. The brief says no *glowing* cards; the architecture says **no cards**, because a non-glowing card is still a card, and it is still the aesthetic of every SaaS landing page ever shipped.

### 06.5 Typography

`Display` · `Heading` (**`as` decoupled from visual level**, so design pressure can never corrupt the document outline) · `Lede` · `Text` · `Mono` · `Eyebrow` · `Ordinal` · `Prose` (66 ch baked in).

### 06.6 Forms

`Form` · `FormField` (**the one component that guarantees no field on this site is ever unlabelled** — label + control + description + error, wired to `aria-describedby` / `aria-invalid`) · `TextField` · `TextArea` · `CharacterCountdown` · `SelectField` · `FieldSet` · `FormProgress` · `FormErrorSummary` · `SubmitButton` (`useFormStatus`, pending + disabled + idempotent) · `OtpInput` (6-digit, **paste-aware**, auto-advance, `inputmode="numeric"`, **`autocomplete="one-time-code"`** — iOS autofill only fires on that exact attribute, and forgetting it costs real conversions) · `Honeypot`.

All rendered from the **Field Manifest**. None of them hardcodes a label.

### 06.7 Feedback · Dialogs · Loading · Error · Empty

`Alert` · `InlineError` · `LiveRegion` · `Toast` (Radix; **one** use — "draft cleared". A second use is a design smell) · `Dialog` · `ConfirmDialog` (**one** use — "Start over"; destroying eight minutes of someone's writing requires a confirmation, and it is the one place a modal is unambiguously correct. **No other modals. Ever.**).

`loading.tsx` per layout class: **the page's own layout with its text replaced by neutral bars.** No page-level spinners. A spinner says *"something is happening, but not for you."* A matching skeleton says *"your page is arriving, and it will look like this"* — and reserves the space, so CLS ≈ 0.

`error.tsx` / `global-error.tsx` / `not-found.tsx`, all rendering a shared `ErrorState`. **Errors instruct. They do not apologise, do not blame the user, and never say "Oops!"** An error message is an instruction, not an emotion.

`EmptyState` — used for the **ineligible-email outcome**, which is not an error but an empty result, and must be written as an invitation. An empty screen is an invitation to act.

### 06.8 Application feature

`ApplicationForm` · `ApplicationStep` · `EligibilityGate` · `DraftRestoreNotice` · `SubmissionSummary` · **`ApplicationPreview` (RSC — renders from the Field Manifest, so it cannot lie about the form)** · `fields.ts` · `schema.ts` (derived).

---

## 07. Folder Architecture

```
sgxmeta-builders/
├── app/                            # Routing only. Every page.tsx under ~40 lines.
│   ├── layout.tsx  page.tsx  loading.tsx  error.tsx  not-found.tsx  global-error.tsx
│   ├── sitemap.ts  robots.ts  manifest.ts  opengraph-image.tsx
│   ├── program/page.tsx
│   ├── program/[cohort]/page.tsx   # reserved now, built in v1.1 (N-11)
│   ├── apply/{page.tsx, actions.ts, submitted/page.tsx}
│   ├── faq/  privacy/  terms/
│   └── api/otp/route.ts
│
├── components/
│   ├── ui/            # shadcn lands here, stripped and re-skinned on entry
│   ├── layout/  navigation/  typography/  form/  feedback/  seo/
│
├── features/          # Vertical slices. Deleting a feature is `rm -rf`.
│   ├── application/   # fields.ts ← THE MANIFEST · schema.ts (derived) · components/
│   ├── program/  faq/  timeline/
│
├── content/           # MDX for prose, TS for structure. Zod-validated at build.
│   ├── home.ts  timeline.ts  propositions.ts          ← structured
│   ├── program/*.mdx  faq/*.mdx  legal/{terms,privacy}.mdx   ← prose (C-10)
│   ├── ui.ts                                          ← EVERY user-visible string (N-12)
│   └── schema.ts
│
├── config/
│   ├── routes.ts      # THE ROUTE REGISTRY — the highest-value file in the repo
│   ├── program.ts     # THE PHASE MACHINE — the second-highest (C-1)
│   ├── site.ts  seo.ts
│
├── lib/
│   ├── content/       # loaders — the CMS seam
│   ├── program/       # getProgramPhase() — pure, unit-tested at every boundary
│   ├── validation/    # schema derivation from the manifest
│   ├── eligibility/   # SGXMeta user lookup — `import 'server-only'`. ONE file.
│   ├── applications/  # durable append + async delivery + retry (C-4)
│   ├── email/  ratelimit/  analytics/  observability/  seo/  utils/
│
├── hooks/  providers/  animations/  styles/  types/  constants/
├── icons/             # CUSTOM MARKS ONLY. No Lucide re-export barrel. (N-10)
├── public/fonts/      # self-hosted, subset, variable
├── e2e/  docs/        # docs/architecture.md == this file. ADRs alongside.
└── CODEOWNERS         # content/legal/** requires a legal reviewer
```

### Why each folder — and what was rejected

| Folder | Exists because | Rejected alternative |
|---|---|---|
| `app/` | Routing and nothing else. | Colocating components in route folders — they get "owned" by a route and silently duplicated when a second route needs them. The duplication is invisible because it lives in another directory. |
| `features/` | Vertical slices. Everything about the form is in one place. | Splitting by technical type (all hooks together, all components together) — maximises the number of directories you must open to understand one thing. |
| `content/` | **The seam.** Content is data. Missing FAQ answer → **build failure**, not an empty accordion in production. | Copy in JSX — makes i18n impossible, makes a CMS migration a rewrite, and makes it impossible for a non-engineer to review the words. |
| `content/*.mdx` | Lawyers send redlines, not TypeScript. | v1's TS template literals. MDX is **not a CMS** — it is a file in git with validated frontmatter, which is exactly what v1 said it wanted. |
| `content/ui.ts` | Every button label, error, and empty state as data. | Hardcoded strings — in a project whose copy is a protected milestone. The small strings are the ones written badly at 2am. |
| `config/program.ts` | The phase machine. | Hardcoded dates in components — the failure that made v1's site a lie on 15 March. |
| `lib/applications/` | **Durable append is the commit point.** | A single `save()` to an unspecified downstream — a promise with nothing behind it. |
| `lib/eligibility/` | One function. When SSO arrives in v2, **this is the only file that changes.** | Calling the SGXMeta API from the action — welds our conversion flow to their API shape. |
| `animations/` | Every duration and easing in one file. Motion becomes **reviewable as a system**. | Inline `transition={{}}` — precisely how a "restrained" site accumulates thirty inconsistent animations. |
| `icons/` | **Custom marks only.** Lucide imported directly at call sites. | v1's re-export barrel — which §12.6 of v1 itself called *"a 500 KB unforced error."* |
| `constants/` | One breakpoint definition, read by both Tailwind and `useMediaQuery`. | Two sources of truth — they *will* disagree, and the bug will be intermittent and awful. |

---

## 08. Design System

### 08.0 The thesis

Every token below descends from one sentence. If a token cannot be traced to it, the token is wrong.

> **A technical document, typeset with the care of a printed book, for people who read carefully.**

Not "startup." Not even "premium SaaS." **The printed technical monograph** — foil-stamped spine, wide margins for annotation, a grid you can feel. That is the correct register for builders being invited into something selective, because it treats them as **readers**, and being treated as a reader is the highest compliment an interface can pay a technical person.

Three consequences, and they are the entire design:

1. **The page is a spread, not a screen.** Asymmetric: a margin carrying metadata, a column carrying argument.
2. **The only ornament is the foil.** One accent, used as foil is used on a book: sparingly, structurally, never decoratively. **Budget: ≤ 2% of pixels.**
3. **Rules, not boxes.** Nothing is enclosed. Nothing glows.

**On refusing the default:** near-black + a bright acid accent is the house style of every AI-generated dark landing page, and this site would be indistinguishable from them if we took it. The base is a **warm graphite** — paper under lamplight, not a void. The accent is **brass**: a dulled, low-chroma metallic that reads as *foil stamping*. **Brass at 76% lightness and 0.09 chroma physically cannot glow.** That is exactly why it was chosen. It is a colour that belongs to printed books, which is the world this brand lives in.

### 08.1 Colour

Authored in **OKLCH** — perceptually uniform, so a lightness step of 0.04 is the same *perceived* step at every hue. This is what makes a theme that does not fall apart.

**Tier 1 — primitives.** Never referenced by a component. Ever.

```
--ink-950   oklch(0.145 0.006 75)     --brass-700  oklch(0.470 0.070 78)
--ink-900   oklch(0.190 0.006 75)     --brass-600  oklch(0.560 0.075 78)
--ink-850   oklch(0.235 0.006 75)     --brass-500  oklch(0.660 0.086 80)
--ink-800   oklch(0.285 0.006 75)     --brass-400  oklch(0.760 0.092 82)   ← THE accent
--ink-700   oklch(0.380 0.006 75)     --brass-300  oklch(0.840 0.070 84)
--ink-600   oklch(0.480 0.005 75)
--ink-500   oklch(0.580 0.005 75)     --signal-red    oklch(0.640 0.170  25)
--ink-400   oklch(0.680 0.004 75)     --signal-green  oklch(0.680 0.130 150)
--ink-300   oklch(0.780 0.004 75)
--ink-200   oklch(0.870 0.003 75)
--ink-100   oklch(0.940 0.003 75)
--ink-050   oklch(0.975 0.004 75)   warm paper
```

The neutral ramp carries **chroma 0.003–0.006 at hue 75.** It is not grey; it is grey warmed by a fraction of a degree. On a large dark surface that is the difference between *a void* and *a room with a lamp in it* — invisible when you look for it, obvious when it is missing. That is the definition of craft in a colour system.

**Tier 2 — semantic.** What components use.

| Token | Dark | Light | *(changed)* |
|---|---|---|---|
| `--surface` | ink-950 | ink-050 | |
| `--surface-raised` | ink-900 | #FFFFFF | |
| `--border-hairline` | ink-100 @ 8% | ink-950 @ 10% | the most-used token on the site |
| `--border-strong` | ink-100 @ 16% | ink-950 @ 20% | |
| `--text-primary` | ink-100 | ink-950 | |
| `--text-secondary` | ink-400 | ink-600 | |
| **`--text-muted`** | **ink-500** | **ink-600** | **✻ C-6 — no longer symmetric** |
| `--accent` | brass-400 | brass-600 | |
| **`--accent-bg`** | brass-400 | **ink-950** | **✻ C-6 — see below** |
| `--accent-contrast` | ink-950 | ink-050 | |
| `--focus-ring` | brass-400 | brass-700 | |

**Two corrections from review, and they matter:**

- **`--text-muted` is no longer the same token in both themes.** v1 set it to `ink-500` in both and called the symmetry *"not a coincidence."* Against the light surface, `ink-500` lands at roughly **4.0:1 — a failing ratio for body text.** An aesthetic idea had been allowed to overrule a contrast calculation and was then dressed up as intent. It is now `ink-600` in light. (M-2)
- **The light-theme primary button is not brass.** `brass-600` as a *background* with light text on it does not clear 4.5:1. In light mode the primary button is **ink-950 with paper text** — brass stays as the *accent* (links, focus, rules), where it works. A button is not a place to be brave.

**Tier 3 — component tokens** alias Tier 2. A component **never** touches Tier 1. This ladder — primitive → semantic → component — is what makes a new theme a 20-line diff instead of a two-week refactor.

#### Contrast is computed, not claimed *(C-6)*

Every ratio in v1 was asserted by a document that had not run the numbers, and one of them was wrong. In v2:

> **A CI script reads the token file, computes every declared foreground/background pair in both themes, and fails the build on any pair below its threshold.**

The contrast table is a **generated artifact**, published in `docs/`. Contrast is a test, not a paragraph. This is the single cheapest way to make an accessibility promise that is actually true.

#### Forced colors — the mode that would have deleted this design *(C-7 / M-3)*

The entire structural language here is **hairlines at 8% opacity** and **inputs with a bottom border only.** In Windows High Contrast (`forced-colors: active`), opacity-based borders are overridden and semi-transparent borders effectively vanish. As v1 was specified, the site in forced-colors mode would have become **an undifferentiated wall of text with invisible form fields.** A design with no cards, no shadows, and no fills owes a debt to users who cannot see subtlety.

An explicit, designed layer:

```
@media (forced-colors: active) {
  hairlines      → 1px solid CanvasText
  inputs         → 1px solid ButtonBorder on ALL FOUR SIDES (the rule becomes a box)
  focus ring     → Highlight, forced-color-adjust: none
  accent         → LinkText
  active states  → do not rely on colour (they already don't — §10.5)
  the margin rail → keeps its rule; the rule is now a real border
}
```

This is not a compliance patch. It is **the same design, restated in a palette we do not control** — which is the only honest way to support a mode whose entire premise is that the user, not the designer, chooses the colours.

**Forbidden, permanently:** gradients · glows · coloured shadows · neon · `backdrop-blur` > 8 px · a second accent · colour as the *sole* carrier of any meaning.
**One exception:** a `mask-image` linear-gradient to fade the edges of scrollable containers. It is a masking utility, not decoration, and it is the only gradient in the codebase.

### 08.2 Typography

| Role | Face | Why this one |
|---|---|---|
| **Display** | **Newsreader** (variable, OFL) | A modern text-serif with editorial pedigree, cut for *reading* rather than for headlines — so it stays elegant at 88 px and honest at 24 px. Its low contrast and open apertures survive being set in brass on graphite, where a high-contrast Didone would shatter into hairlines. Nobody reaches for it by default, which is the point. |
| **Text/UI** | **Geist Sans** (variable, OFL) | A neutral grotesque with a drafting-table temperament. It recedes. Body copy should not have opinions. |
| **Utility** | **Geist Mono** (variable, OFL) | Every ordinal, eyebrow, date, breadcrumb, and margin annotation. **The mono is not for code — there is no code on this site.** It is the voice of *metadata*, the way a printed monograph sets its folios in a different face from its body. **This is the most identity-defining typographic decision in the system.** |
| **Emphasis, Reference routes only** | **Newsreader Italic** | *(N-2)* **Geist Sans has no true italic.** Prose emphasis in Terms, Privacy, and FAQ would have fallen back to a **synthetic oblique** — a typographic embarrassment on a site whose entire thesis is typography. Emphasis in prose is therefore set in the **serif italic**, which is both correct and, as it happens, exactly what a printed monograph does. Loaded **only on Reference routes**; it costs nothing on `/` or `/apply`. |

All open-licensed, variable, self-hosted, Latin-subset. **No Google Fonts request at runtime** — a third-party font is a render-blocking dependency on someone else's CDN and a privacy leak, and both are unacceptable on a site whose brand is craft and trust.

**Budget, honestly restated** *(B-3, N-2)*: **≤ 105 KB on `/` and `/apply`** (three faces) · **≤ 145 KB on Reference routes** (four). v1's "≤ 95 KB for three variable faces" was optimistic by roughly 20% and did not account for italics at all. Measured at M2 against the real subsets; the number in this table is replaced by the measurement.

**The scale — hand-tuned, and honestly labelled** *(N-1)*:

v1 claimed a **1.200 modular scale** and then published values that are not a 1.2 ratio. **A ratio you did not use is not a system; it is a decoration on a system.** The real scale, which is hand-tuned because display type and body type do not want the same ratio:

| Token | Mobile → Desktop | Face | Tracking | Leading |
|---|---|---|---|---|
| `--text-display-1` | 40 → 88 | Newsreader 400 | −0.025em | 1.02 |
| `--text-display-2` | 32 → 56 | Newsreader 400 | −0.02em | 1.08 |
| `--text-display-3` | 26 → 36 | Newsreader 400 | −0.015em | 1.15 |
| `--text-lede` | 19 → 22 | Geist 400 | −0.005em | 1.55 |
| `--text-body` | 16 → 17 | Geist 400 | 0 | **1.65** |
| `--text-body-sm` | 14 → 15 | Geist 400 | 0 | 1.6 |
| `--text-caption` | 13 | Geist 400 | 0.005em | 1.5 |
| `--text-mono` | **13** | Geist Mono 400 | **0.08em**, uppercase | 1.4 |

The body ramp is close to 1.2. The display ramp is deliberately steeper, because a display face that scales at the same rate as body text produces headlines that are merely *large* rather than *loud*.

**Optical decisions that separate this from a default:**
- **Negative tracking scales with size.** Large type needs tighter fitting; small type needs looser. A single tracking value across a scale is the most visible amateur tell in a type system.
- **Leading 1.65 on body.** Generous. It is the setting that makes 1,200 words of program detail *feel short*.
- **Mono at 13 px, uppercase, 0.08em.** The "annotation" voice, doing enormous identity work across roughly 200 characters. **13 px is a floor, not a suggestion** (N-3) — the breadcrumb is a navigation landmark, and 12 px uppercase is too small to be one.
- **Measure capped at 66 ch (prose) and 52 ch (hero lede).** Line length is the most under-attended variable in web typography and the one that most reliably separates a *designed* page from a *styled* one.
- **`font-optical-sizing: auto`.** Free craft.
- **`font-variant-numeric: tabular-nums`** on every date, ordinal, counter, and the OTP input. A countdown that shifts width as it ticks is a jitter defect, and it will be noticed.
- **`overflow-wrap: anywhere`** on all user-generated and URL content. A 200-character unbroken string in a proposal must not blow out the layout.

### 08.3 Spacing, sizing, radius, shadow

- **4 px base, 8 px vertical rhythm.** `--space-1` … `--space-48`. Section rhythm: `tight` 64/80 · `default` 96/128 · `loose` 128/192. **Whitespace is the primary structural device on this site, so it is tokenised and reviewable, not improvised.** The most common way a "minimal" design dies is inconsistent vertical rhythm — the page looks *almost* right and nobody can say why it doesn't.
- **Radius:** 2 / 4 / 6 / full. **Nothing is rounder than 6 px.** Large radii read friendly, consumer, soft. This brand is precise. 4 px is the radius of a well-cut printed card: present, but you have to look.
- **Shadow: there are none.** No `box-shadow` token exists, and **stylelint fails the build on one.** Elevation is `--surface-raised` + `--border-hairline`. The single exception: the mobile menu and the confirm dialog use a zero-chroma scrim (`ink-950 @ 60%` + `backdrop-blur(4px)`) — because **modality must be unambiguous**, which is a functional requirement, not a decorative one.
- **Icons:** 16 / 20 / 24. Lucide, `stroke-width: 1.5` (the default 2 is too heavy against Geist and looks bolted on). Icons are **rare** and appear only where they carry information: external-link, chevron, check, alert. **No decorative icons. No icons beside headings.**
- **Controls:** 40 / 48 (default) / 56 px (hero CTA only). All divisible by 8.
- **Z-index:** a frozen 6-step scale. `z-index: 9999` never appears in this codebase.

### 08.4 Grid and containers

12 columns. Gutter 24 (mobile) / 32 (desktop).

| Container | Max | Used by |
|---|---|---|
| `prose` | 680 | Legal, FAQ, long-form |
| `content` | 1080 | Default |
| `wide` | 1280 | Hero, header, footer |

**The editorial split** (≥1024 px): 200 px rail · 48 px gutter · content. Rail is `position: sticky; top: 96px`. **DOM order is content-first** (N-4). This asymmetry is the layout's identity and the reason the site does not look centred-and-generic.

### 08.5 Buttons

| Variant | Appearance | Where |
|---|---|---|
| `primary` | Accent-bg fill, contrast text, radius 4, **no shadow, no gradient** | **Apply.** Nothing else. |
| `secondary` | Transparent, 1 px `--border-strong` | The paired hero action |
| `ghost` | Text only, accent underline on hover | Nav |
| `link` | Inline, **always underlined** | In prose — colour alone is not an accessible affordance and never was |

120 ms `ease-out` on `background-color`, `border-color`, `opacity`. **Never `transform: scale()` on hover** — buttons that grow when you look at them are a tic, and they cost a compositor layer for nothing. `:active` is a 1% opacity drop, not a translate. Press feedback should be *felt*, not watched.

### 08.6 Inputs — the ruled input

Transparent background. **A 1 px bottom border only.** No box, no fill.

A boxed input is a **form** input. A ruled input is a **document** input — a line to write on. It is the exact metaphor of a printed application form, it is quieter when ten of them are stacked on one page, and it is the strongest, cheapest expression of the entire design thesis. Chanel's rule, applied: **the box was the accessory we removed.**

- Rest `--border-hairline` · hover `--border-strong` · focus **accent border *and* the 2 px focus ring** (the ring is what a screen-magnifier user sees; the border is what everyone else sees) · error red border **+ icon + text + `aria-invalid`** — three channels, never one.
- **Labels are always visible, always above.** Placeholder text is never a label. **Floating labels are never used**: they animate, they clip, they break autofill, they break translation, and they exist to save 20 px of vertical space we have in abundance.
- `autocomplete` on every field; browser autofill styles explicitly overridden (default autofill yellow against this palette would be a catastrophe).
- In `forced-colors`, the rule becomes a box (§8.1). The metaphor bends so the user can see the field. That is the correct trade, and it is not close.

### 08.7 Motion (D-6)

Every value in one file. Every animation justified in review.

```
--duration-instant 100ms   --ease-out     cubic-bezier(0.16, 1, 0.3, 1)   ← the site's ease
--duration-fast    150ms   --ease-in-out  cubic-bezier(0.65, 0, 0.35, 1)
--duration-base    220ms
--duration-slow    400ms   ← the hero sequence. The only thing permitted to be slow.
```

**Framer Motion is permitted in exactly two places** (down from four in v1, after the review):
1. `AnimatePresence` — **exit** animations (draft notice, form errors). There is no CSS equivalent for animating an element *out* before unmount, and the hand-rolled `setTimeout` alternative is a bug factory.
2. The hero load sequence.

Everything else is CSS. **The accordion uses `grid-template-rows: 0fr → 1fr`, not Framer Motion.** Hover and focus are CSS-only; Framer Motion is not permitted to touch them.

**Constitution:**
- `LazyMotion` + `domAnimation` (~5 KB, not ~34 KB). `m.*` only. **The full `motion` import is banned by an ESLint rule**, not by a convention.
- **Kill-switch:** if the measured cost at M12 exceeds **5 KB**, Framer Motion is removed and the hero sequence becomes CSS. This is an exit criterion on the milestone, so the decision is made by a number rather than by whoever is in the room.

**Banned:** scroll-jacking · parallax · count-up numbers · cursor followers · **section reveal on every scroll** (an element that fades in every time you pass it is not a design; it is a tax on reading).

**`prefers-reduced-motion: reduce` collapses every duration to 1 ms at the token layer.** Handled **once**, in the tokens — so a new component *cannot forget it*, which is the only way a rule like this survives a year of feature work.

### 08.8 Token naming

`--{tier}-{category}-{variant}-{state}`, kebab-case. Semantics are named for **role, never appearance**: `--text-muted`, never `--text-grey`. The day the light theme ships, `--text-grey` becomes a lie — **and lies in a token system are how design systems die.**

---

## 09. Responsive Strategy

### 09.1 Breakpoints

Defined **once**, in `constants/breakpoints.ts`, read by both the Tailwind config and `useMediaQuery`. Two sources of truth for a breakpoint is a bug generator.

`sm` 640 · `md` 768 · **`lg` 1024 — the threshold at which the rail exists; the most important breakpoint on the site** · `xl` 1280 · `2xl` 1536.

### 09.2 What actually changes

| | Mobile (<768) | Tablet (768–1023) | Desktop (≥1024) |
|---|---|---|---|
| Layout | 1 column | 1 column, wider gutters | **Rail + content** |
| Breadcrumb | Horizontal, mono, above H1 | Horizontal | **In the rail** |
| Section ordinals | **In each section's eyebrow** (`§ 02 — STRUCTURE`) | Same | In the rail |
| Nav | Full-screen panel + persistent Apply | Same | Inline links + Apply |
| Hero display | 40 px | 64 px | 88 px |
| "Why" grid | 1 col | 2 col | 3 col |
| Timeline | Vertical | Vertical | **Vertical still** — a horizontal timeline is a readability trap |
| Definition list | Stacked | Stacked | Two columns |
| Form | Full width | 560 centred | 560 centred |
| Section spacing | 64–96 | 96 | 128–192 |

**The tablet is not a small desktop.** Between 768 and 1023 the rail would compress the measure below 60 ch and break the reading experience, so it is **dropped, not squeezed**. Dropping a feature is a valid responsive strategy and is almost always better than shrinking one.

**But the voice survives the drop** *(v1 §20 R-1, now normative)*: the mono breadcrumb and the section ordinals relocate rather than vanish. The identity is carried by four things — the typographic system, the brass, the ruled inputs and hairlines, and the rail — and **only the fourth is desktop-only.** A design whose identity lives entirely above 1024 px is a desktop design with a mobile fallback, and that is not what this is.

### 09.3 Fluid type and space

`clamp(min, preferred, max)` with the preferred term in `vw` **+ `rem`** — never pure `vw`, which breaks browser zoom and is a **WCAG 1.4.4 failure**, not a theoretical concern. Root font-size is never overridden: a user who set 20 px base text has told us something we are obliged to honour.

Section padding uses `clamp()` too, so the **ratio of whitespace to text is constant from 375 px to 1920 px.** That is what makes a design feel *designed* at every width rather than merely *not broken* at every width.

### 09.4 Touch and input

44 × 44 px minimum targets (WCAG 2.5.8), achieved with padding, not by growing the visible control · 16 px minimum on inputs (below it, iOS Safari zooms on focus — jarring and unfixable after the fact) · hover styles wrapped in `@media (hover: hover)`, because a stuck hover state on a touch device is a bug users can see.

### 09.5 Matrix

320 (must not *break*) · 375 · 390 · 768 · **1023 and 1024 — test both sides of the rail threshold** · 1280 · 1440 · 1920 · **400% browser zoom** (WCAG 1.4.10) · **200% text-only zoom with the rail active** — the case most likely to break, and the one nobody tests.

---

## 10. Accessibility Strategy

**Target: WCAG 2.2 AA in full. AAA on text contrast, because the palette already achieves it and there is no reason to give it back.**

This is not compliance. The audience includes engineers who navigate entirely by keyboard, and a site they cannot operate is a site that has told them, in the most direct terms available, that it was not built for them. That is the precise opposite of the message this program exists to send.

### 10.1 Structure

One `<h1>` per route · levels never skip · the `Heading` component decouples `as` from visual level **specifically so design pressure can never corrupt the document outline** · landmarks (`header`, `nav[aria-label="Primary"]`, `nav[aria-label="Breadcrumb"]`, `nav[aria-label="On this page"]`, `main#main`, `footer`) · `<section aria-labelledby>` · **skip-to-content first in tab order.**

**Lists are lists.** The timeline is an `<ol>`. The breadcrumb is an `<ol>`. The rail's TOC is an `<ol>`. The receipt list is a `<dl>`. Semantics are free, and reimplementing them in `<div>`s is a choice to do more work for a worse result.

### 10.2 Keyboard

- Everything reachable, in DOM order. **No positive `tabindex`. Anywhere. Ever.**
- **DOM order is content-first, rail-second** (N-4). As v1 specified it, every keyboard user tabbed through the entire table of contents before reaching the `<h1>`. That is not a nit; it is a bug on every long page on the site.
- Radix handles the hard cases: focus traps, roving tabindex, `Escape`, focus restoration to the trigger. **This — not the styling — is the entire reason shadcn/ui is in the stack.** We are buying Radix's accessibility work and discarding its visual layer.
- The rail's section links **move focus to the section heading**, not just the scroll position. A scroll that does not move focus abandons keyboard users at the top of the page.
- `OtpInput` handles paste-of-six, `Backspace` traversal, and arrow keys. An OTP field that accepts one keystroke at a time and cannot be pasted into is the most quietly infuriating control on the modern web.

### 10.3 Focus

One universal style: `outline: 2px solid var(--focus-ring); outline-offset: 2px`. `:focus-visible`, so mouse users never see it and keyboard users always do. **Never removed** — `outline: none` without a replacement fails the build.

The ring passes 3:1 against **both** `--surface` **and** `--surface-raised` (SC 1.4.11, 2.4.13), **verified by the contrast script** (§8.1), not by eye. Most focus rings are checked against one background. This one is checked against every background it can land on.

### 10.4 ARIA

The first rule of ARIA is not to use ARIA. Native elements first.

Where genuinely needed: `aria-current="page"` (nav, final breadcrumb) · `aria-current="step"` (timeline) · `aria-expanded` / `aria-controls` (accordion, menu) · `aria-invalid` + `aria-describedby` (every errored field) · `aria-live="polite"` (error summary, route announcer, character countdown) · `aria-live="assertive"` **only** on submission failure — the one message urgent enough to interrupt · `aria-hidden` on every decorative icon and every hairline.

### 10.5 Colour and non-colour

**Every state carries at least two channels. The accent is reinforcement, never signal.**

| State | Colour | + | + |
|---|---|---|---|
| Active nav | accent | underline | `aria-current` |
| Field error | red | error text | icon + `aria-invalid` |
| Current timeline node | accent | filled marker | `aria-current="step"` |
| Prose link | — | **underline** | — |
| Current rail section | accent | 1 px rule | `aria-current` |

`--border-hairline` (~1.3:1) is **decorative only** and is never the sole indicator of anything. An easy rule to break by accident and a hard one to find later — so it is in the PR checklist.

### 10.6 Reduced motion, forced colors, reduced data

- **Reduced motion:** handled at the token layer (§8.7). A component *cannot* forget it.
- **Forced colors:** a designed mode, not a patch (§8.1). **This is the single biggest accessibility gap v1 shipped** — a design made entirely of 8%-opacity hairlines is a design that disappears for the users who most need borders to exist.
- **`prefers-reduced-data`:** the hero sequence does not run; fonts fall back to the system stack. Cheap, and it is the kind of respect this brand claims to have.

### 10.7 Screen readers

Route changes announce and move focus to `<h1>` (§4.6) · submission results announce (a submit button that silently succeeds has failed a screen-reader user) · **the character countdown announces at 80% and at the limit, not on every keystroke** — an unthrottled live region on a textarea is a genuinely hostile experience, and it is a mistake that ships constantly · all icons `aria-hidden`.

### 10.8 Verification — gates, not aspirations

- `eslint-plugin-jsx-a11y` as **error**.
- **axe-core via Playwright on every route, at three viewports, in both themes. Zero violations at any severity.** A gate, not a target.
- **The contrast script** (§8.1) fails the build on any failing token pair.
- Manual: full keyboard pass on every route · VoiceOver (Safari) and NVDA (Firefox) on `/` and `/apply` · **one pass in Windows High Contrast**, which exists as a checklist item precisely because v1 proved it would otherwise be forgotten.

---

## 11. SEO Strategy

**Deliberately narrow, and that is the correct call.** The audience is already inside the product; they arrive by email and Slack. Chasing "developer grant program" traffic would attract exactly the applicants §2.2 says we do not want.

**We optimise for how the page looks when it is shared, and for how it is found by someone who already knows its name. Nothing else.**

### 11.1 Metadata

`generateMetadata()` on every route, from the Route Registry — never hand-written per page. **And now a function of phase** (C-1): a link shared in April must not promise applications that closed in March.

Title `{Page} — SGXMeta Builder Program`, under 60 chars, **verified in a test** · description 150–160 chars, written as a sentence a human would say, not a keyword bag — a description is a *promise*, and a link that over-promises is worse than one nobody clicks · `metadataBase` set once (without it every OG URL ships relative and breaks in every social crawler, silently) · absolute canonicals · `/apply/submitted` and `/404` are `noindex, nofollow`.

### 11.2 Structured data

Typed builders in `lib/seo/`. **Every payload validated against the Rich Results Test in CI** — a subtly invalid schema is worse than no schema, because it is confidence in a lie.

| Schema | Where |
|---|---|
| `Organization`, `WebSite` | Root |
| `BreadcrumbList` | Every non-home route — **generated from the Route Registry, so the visible breadcrumb and the schema cannot disagree.** A common, invisible SEO defect, closed by construction. |
| `FAQPage` | `/faq` — generated from the same MDX the page renders, so it is *honest* |
| `EducationalOccupationalProgram` | `/program` — carries `applicationDeadline` (**a real UTC instant**) and `programPrerequisites` |
| `WebPage` | All |

**We never mark up anything that is not visible on the page.** That is cloaking, it is against Google's guidelines, and it is beneath us.

### 11.3 Open Graph

Dynamic OG via `next/og`, edge-rendered, cached, **phase-aware.** One typographic template: **the title set in Newsreader on the graphite surface, a brass hairline, the mono eyebrow.** No screenshots. No logo-on-gradient. No stock photography.

For most people the OG image is the **first thing they see of this program** — it renders in Slack before the page does. It should look like a book cover, because that is the brand. Getting this right is worth more than any on-page SEO work available to us.

Reviewed **in Slack, iMessage, X, and LinkedIn** before launch — not in a preview tool.

### 11.4 Robots and sitemap

Both generated from the Route Registry. Disallow `/api/`, `/apply/submitted`. `lastModified` from **git**, not `new Date()` — a sitemap whose `lastModified` is always "now" is a sitemap Google learns to ignore.

### 11.5 What we will not do

No keyword-stuffed footer. No doorway pages. No blog written for crawlers. **No FAQ question invented to win a rich result rather than to answer a real anxiety.**

**If a piece of SEO work would make the page worse for the twelve people we actually want, it does not ship.** That is the whole policy, and it should be quoted back at anyone who proposes otherwise.

---

## 12. Performance Strategy

Performance here is not a metric. It is **an expression of respect**, and the most legible signal of craft available on the web. A site that calls itself premium and takes four seconds to paint has refuted itself before a word is read.

### 12.1 Budgets — measured, not invented *(C-3 / B-3)*

**v1's headline budget of "≤ 60 KB first-load JS on `/`" was not aggressive. It was arithmetically impossible.** Next 15 + React 19 ships a framework baseline that `next build` reports at roughly 100–110 kB before a line of our code exists. The number was written because it *sounded* like something a serious team would say — and a budget nobody can hit teaches the team that budgets are decorative, which is strictly worse than having none.

**v2 measures first, then budgets.**

> **At M1, an empty deploy establishes the framework baseline. It is published in the README. Every budget below is a *delta over that measured baseline*, and CI compares against it on every PR.**

| Metric | Budget |
|---|---|
| JS delta over baseline, `/` | **≤ 15 kB** |
| JS delta over baseline, `/apply` | **≤ 45 kB** (the only route allowed to be heavy, and only for the form) |
| JS delta, all other routes | ≤ 8 kB |
| CSS, total | ≤ 20 kB gzip |
| Fonts, `/` and `/apply` | ≤ 105 kB (3 faces) |
| Fonts, Reference routes | ≤ 145 kB (4 faces, incl. Newsreader Italic) |
| LCP p75, mid-tier Android, throttled 4G | ≤ 1.8 s |
| INP p75 | ≤ 200 ms |
| CLS | ≤ 0.05 |
| Lighthouse, every category, every route | ≥ 98 |

**A budget not enforced by a machine is a wish.** Every line above fails the build.

### 12.2 Server Components

**Everything is a Server Component until it proves it cannot be.** `'use client'` requires a one-line justification.

**Six client boundaries** (§6.1), every one a **leaf**. The header is an RSC that renders a client `MobileMenu` island — not a Client Component that happens to render a header. That distinction is worth ~30 kB and, more importantly, it is the difference between an architecture that stays fast and one that decays.

### 12.3 Streaming

Nothing on this site is slow enough to need a `<Suspense>` boundary at v1, and **we will not add them for their own sake.** The pattern is documented in an ADR now so that when the builder showcase arrives, nobody has to re-derive it under pressure.

### 12.4 Images

There are, by design, **almost none.** No hero image. No program image. This is the single largest performance decision on the site, and **it was made for design reasons** — which is what happens when performance and craft are pursued as the same goal rather than traded against each other.

Where they appear: `next/image`, explicit dimensions, AVIF → WebP, correct `sizes`, `priority` **only** on an LCP element. `alt` is mandatory — **a missing `alt` fails the build.** Decorative images get `alt=""`, deliberately.

### 12.5 Fonts

`next/font/local`, self-hosted, variable, subset · `font-display: swap` with a **`size-adjust`-matched fallback stack so the swap causes zero layout shift** — the highest-leverage CLS fix available on a typography-led site, it takes an afternoon, and almost nobody does it · **only above-the-fold faces preloaded** (Geist Sans, Newsreader; Geist Mono carries ~200 characters and can arrive a beat late) · **Newsreader Italic loaded only on Reference routes** · no FOIT, no third-party request.

### 12.6 Bundles

Framer Motion via `LazyMotion` + `domAnimation`, full-import **banned in ESLint** · **Lucide imported directly at call sites — no barrel, and `icons/` holds custom marks only** (N-10; v1 shipped the exact anti-pattern its own performance section forbade) · `@next/bundle-analyzer` on every PR with the diff posted as a comment, because **a bundle regression should be as visible as a failing test** · no moment, no lodash, no date-fns — `Intl.DateTimeFormat` handles every date on this site, and it handles timezones, which we now need (§2.6).

### 12.7 Caching — resolved against the phase machine *(C-1)*

**This is where v1 broke.** It declared every route `force-static` with `revalidate: false`, and simultaneously put a deadline and a "current" timeline node on the homepage. **A statically-generated page with a hardcoded deadline becomes a lie at a known timestamp and stays one until someone remembers to redeploy.**

**v2:**

| Route | Strategy |
|---|---|
| `/privacy`, `/terms`, `/404` | **Fully static, `revalidate: false`.** Phase-independent. Nothing to invalidate. |
| `/`, `/program`, `/faq` | **Static with `revalidate: 300`**, plus a **scheduled purge at every phase boundary** (a cron job reading the same `config/program.ts` the site does). The five-minute window bounds the worst case; the scheduled purge makes the transition *exact*. |
| `/apply` | Static shell. The **phase guard runs in middleware** (not at render), so a closed program 308s at the edge without ever hitting a render. |
| Server Action, `/api/otp` | Dynamic, uncached, rate-limited. |
| OG images | Edge-cached after first render, **keyed by phase**. |

**The phase is derived from a config file, not from a database.** There is no request-time dependency, no origin round-trip, and no reason for the site to be slower because it now knows what time it is. **Correctness cost us nothing.**

### 12.8 Load shape *(A-4)*

The launch email hits the entire user base at once. The traffic shape is **a spike**, not a trickle.

- The static routes are edge-cached and effectively free. The spike lands on **`/apply`'s Server Action** and on `/api/otp`.
- The durable append (§5.4) is the only hard dependency in the request path, and it is the one we control.
- **Rate limits fail closed** — which is correct for abuse and **dangerous under a legitimate spike.** So the limits are set against the *expected legitimate peak* (modelled from the user-base size, not guessed), load-tested at **3× that peak**, and a breach pages someone rather than silently rejecting builders (§12.9).

### 12.9 Observability *(C-13 / M-11)*

v1 specified the tracking of `--space-8` and did not specify how we would find out that applications had stopped arriving. That is an inverted set of priorities.

| Concern | Tool | Alert |
|---|---|---|
| Errors | Sentry (server + client, PII scrubbed) | Any Server Action 5xx |
| Web Vitals | Vercel Speed Insights (field data, p75) | LCP or INP over budget for 24 h |
| Product analytics | One vendor, behind the `lib/analytics/` façade — **no component ever calls an SDK** | — |
| **Submissions** | Durable-append count | **Zero submissions in 6 hours during an `open` phase → page someone.** This is the alert that matters. |
| OTP delivery | Email vendor webhook | Bounce rate > 2% |
| Rate limiting | Upstash metrics | Legitimate-traffic rejections > 0 |

---

## 13. Security Strategy

The site collects personal data from a population we have publicly promised is exclusive. **The posture must be proportionate to the trust the brand is claiming, not to the technical value of the data.**

### 13.1 Headers

Strict, **nonce-based CSP** with `strict-dynamic`, no `unsafe-inline`, no `unsafe-eval` — nonce minted per request in middleware · HSTS (`max-age=63072000; includeSubDomains; preload`) · `nosniff` · `Referrer-Policy: strict-origin-when-cross-origin` · `Permissions-Policy` denying everything (this site needs no camera, no microphone, no geolocation) · `frame-ancestors 'none'` · `Cross-Origin-Opener-Policy: same-origin`.

**The `next-themes` conflict is resolved, not deferred** (N-13). Its anti-FOUC inline script needs the nonce; the nonce is threaded through the provider. **Fallback, documented and ready:** store the theme in a cookie and set the `<html>` class **server-side**, which eliminates the inline script, the FOUC, and the CSP conflict simultaneously. Budgeted at **M2** — not discovered in launch week, which is when this is normally discovered.

### 13.2 Forms

**Server Actions only.** No public mutation endpoint exists to attack. Next's origin check gives CSRF protection, and it is **verified in a test rather than assumed.**

The one route handler (`/api/otp`) is POST-only, rate-limited, and **returns an identical response whether or not the email belongs to a real user.** Anything else turns it into a **user-enumeration oracle against the SGXMeta customer base** — a serious leak from a site whose entire premise is *we know who our users are.*

### 13.3 Validation

Zod, server-side, **unconditional**, every field, every submission — the client schema is a UX affordance and is treated as untrusted input · `.max()` on every string (an unbounded text field is a memory-exhaustion vector) · `.strict()` (unknown keys rejected, not stripped) · **limits counted in code points** (N-5), so an applicant writing in Japanese is not told their 400-character answer is 900 · **no regex on names** (N-6) · **no file uploads at v1** — a link is requested instead, which removes an entire vulnerability class (malware, zip bombs, path traversal, storage abuse) for the price of asking someone to paste a URL. **The cheapest security control is the feature you did not build.**

### 13.4 Eligibility, PII, and the oracle we almost built *(C-11 / M-7)*

The SGXMeta lookup lives behind a **`import 'server-only'`** module with a service token from the environment. `server-only` makes a leak a **build error**, not a code-review catch.

**The correction that matters.** v1's §13.2 correctly refused to reveal account membership. v1's §20 then added an unverified "submit anyway" path that terminated in the message *"We could not find an SGXMeta account for this email"* — **handing an attacker an unauthenticated enumeration oracle against the entire customer base.** The fix that protected the applicant destroyed the control that protected everyone else, and nobody noticed because the two decisions were seven sections apart.

**v2, invariant, stated once so it cannot drift again:**

> **Eligibility is never revealed on any path that has not proven inbox control.**
> Verified path → the message is shown in the UI. Unverified path → a neutral receipt in the UI, and the eligibility answer **by email, to the address in question, and nowhere else.**

Both promises are kept. The rejection that converts into a product signup still exists — it just arrives in an inbox its recipient has proven they own.

**OTP:** 6 digits, single-use, 10-minute TTL, **hashed at rest**, 5-attempt lockout per email.
**PII:** transported over TLS, **never logged.** Log redaction is a **positive allowlist**, not a denylist — a denylist eventually misses a field, and it is always the field you would least like it to miss.
**Retention and deletion** (N-15): applications are purged N months after the cohort closes, **by a job that actually exists**; there is a named deletion address; there is a signed DPA with the email vendor. *A privacy policy describing a retention period nobody built is a lie with a legal department attached.*
**The localStorage draft** contains PII on a possibly-shared machine. It is disclosed in the privacy policy and clearable in one click.

### 13.5 Abuse — five layers, no CAPTCHA (D-4)

| Layer | Control |
|---|---|
| 1 · Honeypot | Hidden, `aria-hidden`, `tabindex="-1"`. Filled → silently accept and discard. Catches most naive bots at zero user cost. |
| 2 · Timing | Submission < 3 s after first paint is rejected. Nobody writes 1,200 characters in three seconds. |
| 3 · Rate limit | Upstash sliding window: 3 OTP / 10 min / email · 10 / h / IP · 5 submissions / h / IP. **Tuned against a modelled legitimate peak, load-tested at 3×** (§12.8). |
| 4 · OTP | **The real gate.** An attacker must control an inbox attached to a genuine SGXMeta account. |
| 5 · Idempotency | Client-generated `submissionId`. Stops the impatient double-click, which causes far more duplicate records than any attacker. |

**Unverified submissions** (the escape hatch) are stored **separately**, rate-limited harder, purged after 72 h if unverified, and **never enter the review queue until verification completes.** The hatch protects the applicant's work without reopening the door it was built to close.

**Why no CAPTCHA:** friction on *everyone* to stop a *few*; an accessibility burden; a data leak to a third party; and here, **redundant** — layer 4 is a strictly stronger control. A CAPTCHA on this form would be a visible admission that we could not think of anything better.

### 13.6 Future auth

When volume justifies it, `/apply` moves behind SGXMeta SSO. `lib/eligibility/` is the seam; the form is already server-validated; the OTP layer is simply removed. **A v2 that costs one file** — and that is not an accident, it is the entire reason the seam exists.

---

## 14. Design Philosophy

> **The audience is being invited into something selective. The most persuasive thing we can do is not to tell them it is selective, but to build something that could only have been made by people who were.**

Craft is the argument. Everything else is commentary.

### 14.1 What we take, and what we refuse

| Reference | Take | **Refuse, and why** |
|---|---|---|
| **Stripe Press** | The core insight: the web can be a *printed object*. Margins, measure, the sense that a human set the type. | Its ornamentation and cover art. Stripe Press is *about* books; we merely think like one. Borrowing its surface would be cosplay. |
| **Anthropic** | Editorial calm. Long-form respected. Copy that assumes intelligence. | Its cream-and-terracotta palette. It is *theirs*, it is now the single most-imitated look in AI-adjacent design, and taking it would read as derivative in the first second — which is the only second we get. |
| **Apple** | Whitespace as confidence. The nerve to leave a page mostly empty. | Its product photography. We have no object to photograph; a builder program's hero is **terms**, not a device. |
| **Linear** | Ruthless density in transactional surfaces. Keyboard-first thinking. The 4 px radius. | Its gradient-and-glow marketing pages. The brief bans them and is right to. |
| **Stripe** | Docs-grade clarity in a marketing context. | Its multi-hue accent system. One accent, or it is not an accent. |
| **Vercel** | Monochrome nerve. Type as the primary visual. | Its near-total achromaticity, which is now so neutral it has become a *genre*. **The brass is what saves us from being another black-and-white developer site.** |
| **South Park Commons / Neo** | The register: a *cohort of people*, not a product. | Their photo-led community warmth. This program's warmth is in its precision, and the two cannot occupy one page. |

### 14.2 The three decisions that define the site

**1 · The margin rail.** The brief demands breadcrumbs everywhere and a flat IA makes them nearly useless. Rather than ship decorative furniture, we gave the breadcrumb a **second job** and made it the identity. **The signature element is made of a requirement.** It looks like an aesthetic choice and it is actually the information architecture, made visible. That is the highest form of the discipline.

**2 · Brass, not neon.** Dark backgrounds pull designers toward luminous accents, because glow is the cheap way to make dark look intentional. Glow is also the aesthetic of every crypto page and every AI-generated hero. **Brass at 76% lightness and 0.09 chroma cannot glow — it can only be stamped.** It behaves like foil: catching light where you place it, invisible where you do not. This is the one place we spent our boldness. **Everything else is quiet so that this can be the thing you remember.**

**3 · The ruled input.** A bottom border instead of a box. One line of CSS, and it changes the meaning of the entire application form: from *"fill out this software form"* to *"write on this line."* The smallest decision in this document and possibly the most-felt.

### 14.3 Why no cards, no shadows, no gradients

The *reason* matters more than the ban.

**A card is a failure of hierarchy** — it says *I could not make these things feel related, so I drew a box around each of them.* **A shadow is a failure of contrast** — a claim of depth on a surface that has none. **A gradient is a failure of nerve** — colour applied where an idea should be.

Remove all three and you are left with type, space, and rule. **There is nowhere to hide.** Every misaligned baseline, every inconsistent gap, every lazy sentence is nakedly visible.

**That exposure is the point.** It is what makes the craft legible to an audience that can read it — and the evaluator persona (§2.1) is reading exactly this.

### 14.4 Copy

Words are design material, and the copy rules bind as tightly as the tokens.

- **Sentence case. Always.** Title Case On Buttons Is A Tell.
- **Active voice.** The button says what happens — *"Apply to the program"* — and the resulting page says *"Application received."* Same vocabulary, all the way through.
- **Numbers over adjectives.** Not "generous funding" — the number. Not "world-class mentorship" — the name and the role. **This audience discounts adjectives to zero and reads numbers carefully.**
- **State the cost.** *"Ten hours a week. Twelve weeks. We accept about one in twenty."* Honesty about cost is the most efficient trust-builder available and does the work of a screening call for free.
- **Errors instruct.** *"Enter the email on your SGXMeta account."* Never *"Oops! Something went wrong."*
- **No superlatives. No exclamation marks.** If the confidence is in the adjectives, it is not confidence.
- **Every user-visible string lives in `content/ui.ts`** (N-12) — including the ones that feel too small to matter. Those are the ones that get written badly at 2 a.m.

---

## 15. Naming Conventions

| Thing | Convention | Example |
|---|---|---|
| Routes | lowercase, kebab, singular noun | `/apply` |
| Folders | kebab-case | `components/navigation/` |
| Component files | kebab-case file, PascalCase export | `margin-rail.tsx` → `MarginRail` |
| Components | PascalCase noun | `ApplicationForm` |
| Hooks | `use-*.ts` → `useThing` | `use-active-section.ts` |
| Server Actions | verb-first, `*Action` | `submitApplicationAction` |
| Utilities | camelCase, verb-first | `formatDeadline` |
| Constants | `SCREAMING_SNAKE`, `as const` | `MAX_PROPOSAL_LENGTH` |
| Types | PascalCase, **no `I` prefix** | `RouteDefinition`, `ProgramPhase` |
| Zod schemas | `camelCaseSchema` | `applicationSchema` |
| Booleans | `is` / `has` / `should` / `can` | `isSubmitting` |
| Handlers | `handle*` (impl) / `on*` (prop) | `handleSubmit` / `onSubmit` |
| CSS vars | `--{tier}-{category}-{variant}` | `--text-muted` |
| Tailwind | semantic tokens, **never literals** | `bg-surface`, never `bg-[#0D0C0B]` |
| Content | MDX for prose, TS for structure | `content/legal/terms.mdx` |
| Analytics | `noun_verb_past` | `application_submitted` |
| Phases | `snake_case` union | `closing_soon` |

**The one hard rule:** a name describes what a thing **is or does**, never what it **looks like**. `--text-muted`, not `--text-grey`. `Proposition`, not `SmallCard`. A name that describes appearance is a name that becomes a lie the first time the design changes — **and the design always changes.**

---

## 16. Reusable Component Inventory

`RSC` = Server Component. `CLI` = Client Component. **Client *boundaries*: 6** (§6.1). Client *components* inside those boundaries: ~25 — a number that costs almost nothing, and which v1 confused with the number that costs everything.

**Primitives (`ui/`)** — Button · Input · Textarea · Label · Select `CLI` · Checkbox `CLI` · Accordion `CLI` · Dialog `CLI` · Toast `CLI` · Rule · Skeleton · VisuallyHidden

**Layout** — Container · Section · Stack · Grid · MarginRail · PageHeader · EditorialLayout · ReferenceLayout · TransactionalLayout · **MinimalLayout** *(new)* — all RSC

**Navigation** — Header `RSC` · NavLink `CLI` · MobileMenu `CLI` · **Breadcrumb `RSC`, one typed prop** *(corrected)* · MarginIndex `CLI` · Footer `RSC` · ExternalLink `RSC` · SkipToContent `RSC` · RouteAnnouncer `CLI`

**Typography** — Display · Heading · Lede · Text · Mono · Eyebrow · Ordinal · Prose — all RSC

**Content** — Proposition · DefinitionList / DefinitionRow · Timeline / TimelineNode *(phase-aware)* · FaqItem · Surface *(lint-allowlisted)*

**Form** *(all rendered from the Field Manifest — none hardcodes a label)* — Form · FormField · TextField · TextArea · CharacterCountdown · SelectField · FieldSet · FormProgress · FormErrorSummary · SubmitButton · OtpInput · Honeypot

**Feedback** — Alert · InlineError · LiveRegion · ErrorState · EmptyState · Spinner *(submit button only — never page-level)*

**Utility** — ThemeToggle `CLI` · ScrollReveal `CLI` *(the only motion entry point)* · ClientOnly `CLI` · Balancer

**SEO** — JsonLd · BreadcrumbSchema · FaqSchema · OrganizationSchema · ProgramSchema — all RSC, all phase-aware

**Program** *(new)* — PhaseGate `RSC` · PhaseAwareCta `RSC` · Deadline `RSC` *(UTC instant → local time, zone named)*

**Application** — ApplicationForm `CLI` · ApplicationStep · EligibilityGate `CLI` · DraftRestoreNotice `CLI` · SubmissionSummary · **ApplicationPreview `RSC` (renders from the Field Manifest)**

---

## 17. Implementation Order

Milestones with **exit criteria**. A milestone without one is a mood.

| # | Milestone | Exit criterion |
|---|---|---|
| **M0** | **ARB sign-off** | This document approved. Open questions have owners. |
| **M1** | **Foundation + baseline** | Next 15, TS strict, Tailwind, ESLint (`boundaries`, `jsx-a11y`), **stylelint (no box-shadow, no raw hex, no radius > 6px)**, Prettier, Husky, CI, Sentry. Deploys. **And: the framework JS baseline is measured on an empty deploy and published in the README** (C-3). Every later budget is a delta against it. |
| **M2** | **Tokens, type, themes** | The three-tier ladder. Fonts self-hosted, subset, `size-adjust`-matched. **The contrast script runs in CI and passes.** Forced-colors layer written. `next-themes` + CSP nonce resolved. A `/dev/tokens` page renders the whole system in both themes. **Design signs off on the token page — not on a mockup — and sees no component until it is approved.** |
| **M3** | **Registry, phase machine, content layer** | `config/routes.ts` + `config/program.ts` + MDX/TS content, all Zod-validated. **`getProgramPhase()` unit-tested at every boundary, including the millisecond either side.** All routes exist, empty, with correct metadata, sitemap, robots. |
| **M4** | **Layout primitives** | Container, Section, Stack, Grid, Rule, MarginRail, four layout classes. Visual check at every breakpoint, **both sides of `lg`**. |
| **M5** | **Navigation** | Header, footer, mobile menu, breadcrumbs, rail TOC, skip link, theme toggle, route announcer. **Full keyboard pass green. axe green. DOM order content-first.** Navigation is built early and frozen, because it is the first thing built and the last thing anyone wants to change. |
| **M6** | **Reference routes** (`/privacy`, `/terms`, `/404`) | **Shipped first, deliberately.** They are the simplest use of the Reference and Minimal classes and will expose every gap in M2–M5 while the cost of fixing them is near zero. **Shipping the legal pages before the homepage is counter-intuitive and correct.** |
| **M7** | **`/faq`** | Accordion (CSS height), deep-linking, `FAQPage` schema from the same MDX. |
| **M8** | **`/program`** | Full editorial layout, rail live, phase-aware. **The first real test of the design thesis. If it fails, it fails here — and there is still time.** |
| **M9** | **`/` Landing** | Seven sections. Hero sequence. Phase-aware throughout. Built *after* `/program` because by now every component it needs already exists — **the homepage should be an assembly job, not an invention.** |
| **M10** | **`/apply`** | Field Manifest → schema → form → preview. Validation. Draft persistence. OTP (sent at Step 3). **Durable append.** Async delivery. Confirmation email with a full copy. Every failure state. **The largest milestone. Do not compress it.** |
| **M11** | **SEO** | Schemas validated in CI. Phase-aware OG. Canonicals. Sitemap verified live. |
| **M12** | **Performance** | Every budget in §12.1 met against the measured baseline, CI-enforced. **Framer Motion measured — over 5 kB and it is removed** (D-6). Fonts verified zero-CLS. |
| **M13** | **Accessibility audit** | Keyboard, VoiceOver, NVDA, **Windows High Contrast**. Zero axe violations. Contrast script green. External audit if budget permits. |
| **M14** | **Security & load** | CSP strict in production. **Enumeration test on both the OTP path and the unverified path.** Rate limits load-tested at 3× modelled peak. PII redaction verified by reading the logs. Retention job runs. |
| **M15** | **Content freeze & copy edit** | Every word read aloud by someone who did not write it. **The copy is the product. This needs a real week, and it is the first thing that will be compressed if the schedule slips — which is why it is written down here as protected.** |
| **M16** | **Production audit** | §19, fully green, signed by named owners. |

**Sequencing rationale.** The conventional order — homepage, then inner pages, then the form — is wrong. It front-loads the highest-opinion surface **before the system exists to build it**, which guarantees the homepage becomes a pile of bespoke one-offs that the rest of the site then imitates. Building `/privacy` first proves the system on a page nobody will argue about. By the time we reach `/`, it is an assembly of proven parts, and the only argument left is about **content** — which is the argument worth having.

---

## 18. Technical Debt Prevention

Debt is **a decision made in one place that then has to be re-made in ten.** Every mechanism here removes a decision from the future.

### 18.1 Duplication

| Mechanism | Kills |
|---|---|
| **Route Registry** | Route strings in nav, breadcrumbs, sitemap, metadata, JSON-LD — five places that drift into four bugs. |
| **Phase machine** | `if (new Date() > ...)` scattered through components. |
| **Field Manifest** | The form, the schema, the preview, and the confirmation email drifting apart. *(v1's answer — "the preview imports the schema" — did not work, because a schema does not contain question text.)* |
| **`content/ui.ts`** | The same button label written three slightly different ways. |
| **Tokens only, no literals** | `#0D0C0B` in forty files and wrong in three. Stylelint-enforced. |
| **`animations/`** | Thirty subtly different easing curves. |
| **`lib/analytics/` façade** | `apply_click`, `applyClicked`, `click_apply`. |
| **`Container` owns horizontal padding** | Six components with six opinions about page margins. |

**Rule of three:** copy once. Copy twice, open an issue. Copy three times, it is a component — no discussion. Premature abstraction is real, but on a site this size **premature duplication is the far more expensive mistake, and it is the one that compounds.**

### 18.2 Prop drilling — prevented structurally, not by convention

1. **Server Components fetch their own data.** There is no drilling problem when there is nothing to drill. Each section imports what it needs. **This is the largest architectural benefit of RSC, and it is routinely wasted by teams who keep threading props out of habit.**
2. **Composition over configuration.** `<Section><Heading/><Text/></Section>`, not `<Section title=".." body=".." variant=".." />`. A component with more than six props should have been a slot — and that is a review comment with teeth.
3. **Context for exactly three things:** theme, mobile-menu state, RHF form context. A fourth requires an ADR.
4. **`cva` for variants**, so variant growth does not become prop growth.

### 18.3 Enforced boundaries

`eslint-plugin-boundaries` in CI. `ui/` **cannot** import `features/`. `features/application` **cannot** import `features/faq`. Not a guideline — **a build failure.** Guidelines lose to deadlines. Build failures do not.

Every component carries a three-line header: what it is, which tier, and why it is a client component if it is.

### 18.4 Adding a route

1. Entry in `config/routes.ts`.
2. Content module.
3. `app/{route}/page.tsx` — pick a class, render sections.

Nav, breadcrumbs, sitemap, robots, metadata, and JSON-LD **update themselves.**

**If adding a route ever requires touching more than three files, the architecture has failed — and it is this document that must change, not the code that must be patched.**

### 18.5 The refactors we have already paid for

| Future demand | Cost |
|---|---|
| "We need a CMS." | Swap the loader in `lib/content/`. |
| "We need i18n." | Content is data. **UI strings are data.** Registry supports a locale segment. |
| "We need a light theme." | It already exists, and it is *designed*, not inverted. |
| "We need auth." | `lib/eligibility/` — **one file.** |
| "Applications need to go to X now." | `ApplicationSink` — **one file**, and the durable append means changing it cannot lose data. |
| "Cohort 02." | Phase machine + `/program/[cohort]`. |
| "The design has to change." | Tokens. Zero literals in components. |
| "Add a question to the form." | **One line in the Field Manifest.** The form, the schema, the preview, and the email all follow. |

**Every one of these is a one-file change *because a seam was placed there deliberately, before it was needed.*** That is what this document is for, and it is the entire value of writing it before anyone opens an editor.

---

## 19. Production Readiness Checklist

Green **and initialled by a named owner.** A checklist without owners is a document; a checklist with owners is a gate.

**Product / phase** *(new)*
- [ ] Every phase transition rehearsed on a preview deploy by moving the system clock
- [ ] `/apply` correctly 308s in every non-open phase
- [ ] Deadline renders correctly in Auckland, Berlin, and San Francisco
- [ ] The `closed` state was **seen by a human** before it goes live

**Accessibility**
- [ ] Zero axe violations — every route, 3 viewports, both themes
- [ ] Full keyboard traversal; no traps; content-first DOM order verified
- [ ] VoiceOver + NVDA on `/` and `/apply`
- [ ] **Windows High Contrast pass** — inputs visible, hairlines visible, focus visible
- [ ] Contrast script green; **generated contrast table committed**
- [ ] `prefers-reduced-motion` verified by *turning it on*
- [ ] Usable at 400% zoom and 200% text-only zoom **with the rail active**
- [ ] Touch targets ≥ 44 px

**Performance**
- [ ] Framework baseline published; **all budgets are deltas against it and all pass**
- [ ] Lighthouse ≥ 98, four categories, seven routes
- [ ] Zero font-swap layout shift (`size-adjust` verified)
- [ ] Framer Motion ≤ 5 kB **or removed**
- [ ] Tested on a **mid-tier Android on throttled 4G** — not a MacBook on office wifi

**SEO**
- [ ] Titles and descriptions unique, in-length, **phase-correct**
- [ ] All JSON-LD passes Rich Results; `BreadcrumbList` matches the visible breadcrumb (automated)
- [ ] OG images reviewed **in Slack, iMessage, X, and LinkedIn** — not in a preview tool

**Security**
- [ ] CSP strict, nonce-based, no `unsafe-inline`, **verified in production**
- [ ] **Enumeration test: identical responses for real and fake emails — on the OTP path AND the unverified-submission path**
- [ ] Rate limits load-tested at 3× modelled peak; **legitimate-traffic rejections = 0**
- [ ] No secrets in the client bundle (grep the build output, do not trust the linter)
- [ ] PII redacted — **verified by reading the logs**
- [ ] **Retention job runs. Deletion address works. DPA signed.**

**Data integrity — the invariant**
- [ ] **A 1,200-character proposal survives: network failure, server 500, sink outage, double-submit, and tab close.** Tested explicitly, all five. **This is the one bug that is unforgivable, and it is the one every architecture review forgets to test.**
- [ ] Duplicate submission from the same verified email returns the original reference, not an error
- [ ] Confirmation email contains a complete, readable copy of the application

**Code quality**
- [ ] TS strict; **zero `any`, zero `@ts-ignore`**
- [ ] ESLint clean incl. `boundaries` and `jsx-a11y` as errors
- [ ] Zero raw hex, zero magic numbers, zero hardcoded routes, zero Lucide barrel imports — all lint-enforced
- [ ] Every `'use client'` justified in a comment

**Testing**
- [ ] Unit: phase boundaries · schema derivation · breadcrumb resolution · code-point counting · rate limits
- [ ] E2E: happy path · invalid submission · OTP failure · **unverified escape hatch** · draft restore · network failure mid-submit · double-submit · **applying after the deadline**
- [ ] Visual regression: seven routes × two themes

**Documentation & DX**
- [ ] This blueprint at `docs/architecture.md`; ADRs for every decision in §0.3
- [ ] README: setup, env, deploy, **the measured baseline**, "how to add a route" (three steps), "how to add a form question" (one line)
- [ ] **Runbook: what to do when applications stop arriving** — including who gets paged
- [ ] `CODEOWNERS`: `content/legal/**` requires a legal reviewer

---

## 20. Architecture Review of v2

v1's review found seven weaknesses in itself. The ARB found nineteen more, four of them fatal. **A second review that finds nothing has not been performed.** So:

### The four things v2 still gets away with

**1 · The Field Manifest is a small framework, and small frameworks grow.**
Deriving a Zod schema, a rendered form, a static preview, and an email template from one declarative object is elegant *now*, at eleven fields. At forty fields with conditional logic and cross-field validation, it becomes a form engine nobody chose to build. **Mitigation:** the manifest is explicitly capped — **no conditional fields, no cross-field rules, no dynamic sections.** The moment one is needed, the manifest is abandoned for a hand-written form and the preview goes back to being hand-maintained. That trade is *fine*; what is not fine is discovering it three abstractions later. **This limit is written into the ADR.**

**2 · The phase machine assumes the program runs on schedule.** It will not. Deadlines get extended by four days at 6 p.m. on a Friday. **Mitigation:** phase dates are **environment-overridable**, and a date change is a config commit that triggers a redeploy and a cache purge — deployable by a non-engineer with a PR. **The phase is never derived from a database**, because that would put a request-time dependency into a static site to solve a problem that happens twice a year.

**3 · "Never lose a proposal" is now backed by a durable write we have not chosen the storage for.** Open Question 2 remains open, and the guarantee is only as good as that storage's durability. **Mitigation:** the durable append has **one hard requirement** — it must be a store the site team operates and can verify, not a partner API with an unknown SLA. Anything else is a promise about someone else's uptime.

**4 · The site is still one bad copy edit away from looking unfinished.** v1's Challenge 7 stands, unmitigated and unmitigable: strip the cards, the shadows, the gradients, the illustration, and what remains is **words and whitespace.** If the copy is mediocre, this is not "minimal and premium" — it is *empty*. A site with a beautiful gradient survives bad copy. **This one cannot.**

That is the deal, and it is signed with open eyes. The absence of decoration is a **claim**: *we did not need to dress this up.* If the copy cannot back the claim, the claim indicts us. Which is why **M15 is protected**, why **placeholder copy is banned from the first commit** (lorem ipsum hides exactly this failure mode until the layout has been built around a lie), and why the copy rules in §14.4 are **review criteria, not suggestions.**

### What the board is confident about

The **phase machine** turns a launch-day website into a product. The **corrected breadcrumb** replaced an elegant impossibility with a stronger guarantee. The **measured baseline** replaced a number that would have taught the team to ignore numbers. The **durable-write-first pipeline** turned the document's boldest promise into an architecture instead of a sentence. And the **enumeration fix** closed a hole that two individually-correct decisions had opened between them — which is the exact class of bug that only a review, and never an author, will find.

Everything good in v1 survived. One thing was deleted. Four things were corrected. Five were added.

---

## Closing

Seven decisions that will still be paying rent in two years:

1. **The Route Registry** makes navigation, breadcrumbs, metadata, sitemap, and structured data *incapable* of disagreeing.
2. **The Program Phase machine** makes the site correct on every day of the program, not just the first one.
3. **The Field Manifest** makes the form, its schema, its preview, and its receipt incapable of drifting.
4. **Four layout classes** make the design system a constraint the site cannot escape.
5. **Durable-write-first** makes "we never lose your work" a true statement rather than an aspiration.
6. **Verified-email submission** enforces exclusivity without building authentication — and turns the rejection of an ineligible applicant into a product signup.
7. **No cards, no shadows, no gradients** leaves nothing to hide behind, which is the point, and the reason copy is a milestone rather than a task.

The riskiest thing in this document is unchanged from v1: **this design cannot survive mediocre writing.** That risk is accepted deliberately, because the alternative — a site with enough visual noise to survive bad copy — is a site that has already conceded it will have bad copy.

The program is asking twelve builders to do their best work.

**The site should be evidence that we did ours.**

*Approved for M1, contingent on the four open questions in §0.2 receiving owners.*
