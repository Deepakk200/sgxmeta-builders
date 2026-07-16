# Sagnex Builder Program — Design Constitution

> **This is the single source of truth for visual identity.** Every prompt derives colors,
> type, and spacing from here. No prompt may introduce a new color or font.
>
> **Precedence note (added on install):** `docs/architecture.md` remains the authority for
> *structure* — routing, the phase machine, the content layer, component hierarchy, layout
> primitives, and the token *pipeline* (OKLCH tiers + the CI contrast gate). This Constitution
> is the authority for *visual language* — palette, type, motion, the Manifest concept. Where
> the two conflict on color/font/identity, this Constitution wins. Reuse the existing
> architecture and improve in place; never scaffold a second app or restructure directories.

---

## Rebrand in progress — "Dark Crimson" (started at §01 Hero)

The brand is migrating from the light porcelain + ultramarine Manifest language toward a
**dark-crimson** identity (near-black ground, crimson accent), matching the Sagenex reference.
This is a deliberate, approved supersession of the light rules **for migrated surfaces only** —
where the two conflict, the rebrand wins on those surfaces.

- **Migrated:** §01 Hero (`app/_home/hero.tsx` + `styles/hero.css`). Palette is scoped to
  `.hero-dark`, so it does not touch the rest of the site.
- **Not yet migrated:** §02–§08 and the header/footer remain on the light Manifest language
  below. Do not port crimson into them until each is intentionally migrated.

**Dark-crimson tokens** (authored in `styles/hero.css`, scoped to `.hero-dark`):

```css
--h-bg:          #0B0809;  /* near-black ground (warm) */
--h-ink:         #F6F3F4;  /* primary text */
--h-sub:         #B8AFB3;  /* body / secondary */
--h-muted:       #8B8388;  /* mono labels, captions */
--h-solid:       #17131A;  /* solid inner panels */
--h-crimson:     #F9425B;  /* bright accent — headline word, icons, active dots */
--h-crimson-mid: #DD1C3C;  /* CTA gradient top */
--h-crimson-deep:#AB0F27;  /* CTA gradient bottom (white label clears AA across the gradient) */
--h-line:  rgb(255 255 255 / 9%);   /* hairlines */
--h-line-2:rgb(255 255 255 / 16%);  /* stronger borders */
```

**What the rebrand relaxes for migrated surfaces** (still forbidden everywhere else): a bold
**Geist Sans** display headline (not Instrument Serif), real `box-shadow` for glass elevation +
the CTA glow, `backdrop-filter` glass, and 12–20px card/panel radii. These are documented as file-scoped
lint exceptions at the top of `styles/hero.css`. Motion stays purposeful and
`prefers-reduced-motion`-safe; the visualization's ambient drift is the one sanctioned loop here.

---

## Positioning

Sagnex Builder Program is not a SaaS marketing page. It is an application to a program —
closer to a fellowship, a press imprint, or an atelier than to a product landing page. The
reader is a founder, operator, or agency lead with an idea and no build team. The page's single
job: make them believe the idea is buildable here, then make them apply.

**Tone:** assured, specific, unhurried. No hype adjectives. No "revolutionize," "empower,"
"unlock," "supercharge." Write like Stripe Press jacket copy — declarative sentences, concrete
nouns.

## Concept: "The Manifest"

An idea enters as a line item and leaves as a shipped product. The site is structured like a
manifest — a numbered record of that passage. The Builder Journey (Idea → Review → Strategy →
Build → Launch → Support) is a genuine ordered sequence, so numbering carries real information
and is allowed. Nothing else on the site gets decorative numbering.

**Signature element:** a fixed index spine on the left edge (desktop ≥1280px) — a thin vertical
rule with mono section marks that fill in as the reader scrolls. It is the one memorable device.
Everything else stays quiet.

## Color tokens

Light-first. Cool porcelain paper, print-ink blue, copper used only as a hairline — never as a
fill, never as a button.

```css
--paper:        #F8F8F6;  /* page background, cool porcelain */
--paper-raised: #FFFFFF;  /* cards, panels */
--ink:          #101318;  /* primary text; also the one inverted section */
--ink-soft:     #1A1F27;  /* raised surfaces inside inverted sections */
--slate:        #5A6270;  /* secondary text, captions */
--mist:         #E3E5E1;  /* borders, dividers, 1px hairlines */
--ultramarine:  #21329B;  /* brand. links, primary CTA, active states, data strokes */
--ultramarine-veil: #21329B14; /* 8% wash — the ONLY tint allowed */
--copper:       #B4703A;  /* hairline accent ONLY: index marks, underlines, rules */
--error:        #A32B2B;  /* form errors ONLY — 2px left border on the message; text stays --ink */
```

**Rules:** no gradient may exceed a 6% luminance delta. No colored shadow. No glassmorphism
except a single 1px inner highlight on inverted-section cards. Exactly one inverted (`--ink`)
section on the homepage: the Featured Showcase.

> **Sanctioned exception — §04 "The Builder OS" (`app/_home/builder-os.tsx`).** This one section is
> the platform showpiece and is explicitly permitted to add subtle *depth* the rules above otherwise
> forbid: a faint background grid, a soft on-brand mesh (ultramarine/copper radial washes), fine
> noise, glass panels (`backdrop-filter`), and a light mouse parallax. Constraints still hold: colour
> stays on-brand (ultramarine is the only data/active fill, copper hairline-only), motion stays
> purposeful and `prefers-reduced-motion`-safe, and this remains the light language — §06 keeps its
> status as the only `--ink` inverted section. Do not port these effects to any other section, and do
> not "correct" §04 back to flat — the exception is deliberate.

## Type

- **Display:** Instrument Serif — 400 only. Used at ≥40px. Tight leading (0.98–1.05). Never for UI.
- **Body/UI:** Geist Sans — 400/500. Body 17px/1.65. Never bold above 500.
- **Utility:** Geist Mono — 400, uppercase, 11–12px, tracking 0.14em. Eyebrows, index marks,
  data labels, code.

**Type scale (desktop):** 96 / 64 / 40 / 28 / 20 / 17 / 15 / 12.
Only the display serif is allowed to be large. Body never exceeds 20px.

## Layout

- Grid: 12 col, 1280px max content, 1440px max shell, 24px gutters (16px mobile).
- Vertical rhythm: sections are 160px desktop / 96px mobile. Never smaller. Whitespace is the product.
- Radius: 4px everywhere. 0px on hairline rules and the index spine. Nothing rounder.
- Borders: 1px `--mist`. Shadows: at most `0 1px 2px #10131808` — one elevation step only.

## Motion

Framer Motion. Purposeful only.

- Entrance: opacity 0→1, y 12px→0, duration 0.5, ease `[0.16, 1, 0.3, 1]`,
  `viewport={{ once: true, margin: "-15%" }}`.
- Stagger children: 0.06s. Never more than 6 staggered children.
- Hover: 150ms. Translate ≤2px. Never scale text.
- Everything wrapped in `useReducedMotion()`. Zero parallax. Zero looping ambient animation
  except a single 8s connection-line draw in the Hero visualization.

## Copy source of truth

- **H1 direction:** an idea is not the hard part. Building it is.
- Program is open to existing Sagnex users and anyone they refer.
- **Audiences:** Startup, Business, Creator, Agency, Enterprise.
- **Build categories:** AI Products, Applications, Websites, Automation, Enterprise Software, Dashboards.
- **Journey:** Idea, Review, Strategy, Build, Launch, Support.

---

## Standing rules (injected into every prompt)

- Reuse existing files, components, and architecture. Improve in place. Do not restructure directories.
- No new dependency without asking first.
- No placeholder lorem. Write real copy from the Design Constitution.
- No stock icon sets. Visuals are drawn as UI (mockups, panels, rules, SVG), not as icons.
- Every interactive element: visible focus ring (2px `--ultramarine`, 2px offset), keyboard
  reachable, `prefers-reduced-motion` honored.
- Ship a screenshot at 1440 and 390 in the summary of every prompt.
- If a prompt would drift into an architecture rewrite: reuse the existing architecture, improve
  only what the prompt names.
