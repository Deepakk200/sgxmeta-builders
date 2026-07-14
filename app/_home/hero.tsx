import Link from 'next/link';
import { APPLY_PATH, PROGRAM_PATH } from '@/config/routes';
import { Container } from '@/components/layout/container';
import { Display } from '@/components/typography/display';
import { Eyebrow } from '@/components/typography/eyebrow';

// Hero §01 — asymmetric editorial (Design Constitution, CLAUDE.md). Left 7/12 holds all type;
// right 5/12 is the reserved visualization frame. Stacks below lg. Server Component: all motion
// is CSS (styles/hero.css) — zero added JS. Entrance is one orchestrated rise (60ms stagger via
// animationDelay), plays once on mount, reduced-motion → final state. The H1 keeps the focusable
// #page-title (route announcer target). CTAs earn sophistication with restraint (no gradient/glow).

const PRIMARY_CTA =
  'inline-flex h-12 items-center justify-center rounded bg-ultramarine px-6 text-paper transition duration-150 ease-manifest hover:-translate-y-px hover:[background-color:color-mix(in_srgb,var(--ultramarine)_94%,black)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus';

// Text link, ink, 1px mist underline that a copper underline draws over left→right on hover.
const SECONDARY_CTA =
  'relative inline-block border-b border-mist pb-px text-ink after:absolute after:inset-x-0 after:-bottom-px after:h-px after:origin-left after:scale-x-0 after:bg-copper after:transition-transform after:duration-[180ms] after:ease-manifest hover:after:scale-x-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus';

const META = ['Open to referrals', 'Websites', 'Apps', 'SaaS', 'AI', 'Automation', 'Enterprise'];

export function Hero() {
  return (
    <section aria-labelledby="page-title" className="flex items-center lg:min-h-[min(88vh,900px)]">
      <Container width="content" className="w-full">
        <div className="grid items-center gap-x-6 gap-y-16 lg:grid-cols-12">
          {/* Left — all type (7/12). */}
          <div className="lg:col-span-7">
            <div className="hero-rise">
              <Eyebrow>The Sagnex Builder Program</Eyebrow>
            </div>

            <div className="hero-rise mt-6" style={{ animationDelay: '60ms' }}>
              <Display as="h1" size={1} id="page-title" tabIndex={-1} className="leading-[0.98] focus:outline-none">
                An idea is not the hard part. Building it is.
              </Display>
            </div>

            <p className="hero-rise mt-8 max-w-[52ch] text-lede text-slate" style={{ animationDelay: '120ms' }}>
              The Builder Program is open to existing Sagnex users and anyone they refer. Bring a
              product, a platform, or a problem. We take it from idea to launch.
            </p>

            <div
              className="hero-rise mt-10 flex flex-wrap items-center gap-x-8 gap-y-4"
              style={{ animationDelay: '180ms' }}
            >
              <Link href={APPLY_PATH} className={PRIMARY_CTA}>
                Apply to build
              </Link>
              <Link href={PROGRAM_PATH} className={SECONDARY_CTA}>
                How the program works
              </Link>
            </div>

            <div
              className="hero-rise no-scrollbar mt-10 flex divide-x divide-mist overflow-x-auto"
              style={{ animationDelay: '240ms' }}
            >
              {META.map((m) => (
                <span
                  key={m}
                  className="whitespace-nowrap px-3 font-mono text-[11px] uppercase tracking-[0.14em] text-slate first:pl-0"
                >
                  {m}
                </span>
              ))}
            </div>
          </div>

          {/* Right — reserved visualization frame (5/12). Sized now so Prompt 03's fill causes
              zero layout shift; this pass renders the composition. */}
          <div className="lg:col-span-5">
            <HeroVisual />
          </div>
        </div>
      </Container>
    </section>
  );
}

// ── The visualization — interface rendered as interface (decorative, aria-hidden). ───────────
// Three floating UI panels on a 2D diagonal + an SVG connector layer beneath. All motion is CSS
// and plays once on mount; the copper ambient dash is the site's only loop. <lg: A + C only,
// stacked, connectors hidden. No canvas, no images — inline SVG + DOM.
const PANEL =
  'rounded border border-mist bg-paper-raised shadow-1 transition duration-150 ease-manifest hover:-translate-y-0.5 hover:[border-color:color-mix(in_srgb,var(--ink)_20%,transparent)]';
const FIELD = 'font-mono text-[10px] uppercase tracking-[0.12em] text-slate';
const SCOPE = [
  { label: 'Architecture', w: '90%', d: '0ms' },
  { label: 'Interface', w: '72%', d: '80ms' },
  { label: 'Automation', w: '58%', d: '160ms' },
];

function HeroVisual() {
  return (
    <div aria-hidden="true" className="relative flex flex-col gap-4 lg:block lg:h-[480px]">
      {/* Connector layer — beneath the panels, desktop only. */}
      <svg
        viewBox="0 0 400 480"
        preserveAspectRatio="none"
        fill="none"
        className="absolute inset-0 hidden h-full w-full lg:block"
      >
        <path
          d="M220 130 L220 152 Q220 160 212 160 L168 160 Q160 160 160 168 L160 176"
          className="hero-draw"
          stroke="var(--ultramarine)"
          strokeOpacity="0.4"
          strokeWidth="1"
          strokeLinecap="round"
        />
        <path
          d="M160 288 L160 330 Q160 338 152 338 L128 338 Q120 338 120 346 L120 360"
          className="hero-draw"
          stroke="var(--ultramarine)"
          strokeOpacity="0.4"
          strokeWidth="1"
          strokeLinecap="round"
        />
        {/* Ambient copper dash, A→C (behind panels). The site's only loop. */}
        <path
          d="M220 130 L220 155 Q220 160 215 160 L165 160 Q160 160 160 166 L160 330 Q160 338 152 338 L128 338 Q120 338 120 346 L120 360"
          className="hero-travel"
          stroke="var(--copper)"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
        {/* Square junction nodes. */}
        {(
          [
            [220, 130],
            [160, 176],
            [160, 288],
            [120, 360],
          ] as const
        ).map(([x, y]) => (
          <rect
            key={`${x}-${y}`}
            x={x - 2.5}
            y={y - 2.5}
            width="5"
            height="5"
            fill="var(--ultramarine)"
            fillOpacity="0.4"
          />
        ))}
      </svg>

      {/* Panel A — Intake record (back, top-right). */}
      <div className={`${PANEL} w-full lg:absolute lg:right-0 lg:top-0 lg:z-10 lg:w-[72%]`}>
        <div className={`border-b border-mist px-4 py-2.5 ${FIELD}`}>Intake</div>
        <dl className="grid grid-cols-[auto_1fr] gap-x-5 gap-y-2.5 px-4 py-3.5 text-[13px]">
          <dt className={FIELD}>Idea</dt>
          <dd className="text-ink">Field-ops scheduling for 40 crews</dd>
          <dt className={FIELD}>Type</dt>
          <dd className="text-ink">Internal software · Mobile</dd>
          <dt className={FIELD}>Referred by</dt>
          <dd className="text-ink">Sagnex · verified</dd>
          <dt className={FIELD}>Status</dt>
          <dd className="flex items-center gap-2 text-ink">
            <span className="h-1.5 w-1.5 rounded-full bg-ultramarine" />
            In review
          </dd>
        </dl>
      </div>

      {/* Panel B — build scope (middle, desktop only). */}
      <div className={`${PANEL} hidden lg:absolute lg:left-[3%] lg:top-[34%] lg:z-20 lg:block lg:w-[78%]`}>
        <div className={`border-b border-mist px-4 py-2.5 ${FIELD}`}>Build scope</div>
        <div className="flex flex-col gap-3.5 px-4 py-4">
          {SCOPE.map(({ label, w, d }) => (
            <div key={label}>
              <div className={`mb-1.5 ${FIELD}`}>{label}</div>
              <div className="h-1 w-full bg-mist">
                <div className="hero-fill h-full bg-ultramarine" style={{ width: w, animationDelay: d }} />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Panel C — deploy strip (front, bottom-left). */}
      <div className={`${PANEL} w-full lg:absolute lg:bottom-0 lg:left-0 lg:z-30 lg:w-[66%]`}>
        <div className="px-4 py-3.5">
          <span className="border-b border-copper pb-1 font-mono text-[11px] uppercase tracking-[0.14em] text-ink">
            v1.0.0 · production · shipped
          </span>
        </div>
      </div>
    </div>
  );
}
