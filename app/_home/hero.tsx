import Image from 'next/image';
import Link from 'next/link';
import type { ReactNode } from 'react';
import { APPLY_PATH, PROGRAM_PATH } from '@/config/routes';

// Server Component: no client JS. The entrance orchestrates once via CSS animation-delay. All
// motion is prefers-reduced-motion safe. Palette is scoped to `.hero-dark`, so the rest of the
// light Manifest site is untouched.

// ── drawn glyphs (not an icon set) ──────────────────────────────────────────────────────────────
const gp = {
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.6,
  strokeLinecap: 'round' as const,
  strokeLinejoin: 'round' as const,
};
const CodeGlyph = (
  <svg viewBox="0 0 24 24" width="22" height="22" {...gp} aria-hidden="true">
    <path d="M8.5 9 5.5 12l3 3M15.5 9l3 3-3 3M13 6.5l-2 11" />
  </svg>
);
const SupportGlyph = (
  <svg viewBox="0 0 24 24" width="22" height="22" {...gp} aria-hidden="true">
    <path d="M5 12a7 7 0 0 1 14 0" />
    <rect x="3.5" y="12" width="3.5" height="6" rx="1.4" />
    <rect x="17" y="12" width="3.5" height="6" rx="1.4" />
    <path d="M19 18a3 3 0 0 1-3 3h-2" />
  </svg>
);
const AUDIENCES: { name: string; sub: string; icon: ReactNode }[] = [
  {
    name: 'Startups',
    sub: 'Building the future',
    icon: (
      <svg viewBox="0 0 24 24" width="30" height="30" {...gp}>
        {/* rocket body — teardrop, nose to the top-right */}
        <path d="M19.1 4.9c.5 2.8-.5 5.7-2.7 7.9l-3.1 3.1-5.2-5.2 3.1-3.1c2.2-2.2 5.1-3.2 7.9-2.7Z" />
        {/* window */}
        <circle cx="14.7" cy="9.3" r="1.6" />
        {/* fins */}
        <path d="M8.4 10.4c-1.5-.1-3 .4-4.1 1.5l2.9 1.1" />
        <path d="M13.6 15.6c.1 1.5-.4 3-1.5 4.1l-1.1-2.9" />
        {/* exhaust */}
        <path d="M7.2 16.8c-1 .6-1.7 1.5-2.1 2.7 1.2-.4 2.1-1.1 2.7-2.1" />
      </svg>
    ),
  },
  {
    name: 'Small Businesses',
    sub: 'Going digital',
    icon: (
      <svg viewBox="0 0 24 24" width="30" height="30" {...gp}>
        <path d="M4.5 9 6 4.5h12L19.5 9" />
        <path d="M4.5 9a2.2 2.2 0 0 0 4.4 0 2.2 2.2 0 0 0 4.4 0 2.2 2.2 0 0 0 4.4 0" />
        <path d="M6 11v8h12v-8" />
        <path d="M10 19v-4h4v4" />
      </svg>
    ),
  },
  {
    name: 'Enterprises',
    sub: 'Scaling operations',
    icon: (
      <svg viewBox="0 0 24 24" width="30" height="30" {...gp}>
        <rect x="5" y="4" width="14" height="16" rx="1" />
        <path d="M9 8h.01M15 8h.01M9 12h.01M15 12h.01M10 20v-4h4v4" />
      </svg>
    ),
  },
  {
    name: 'Creators',
    sub: 'Turning ideas into products',
    icon: (
      <svg viewBox="0 0 24 24" width="30" height="30" {...gp}>
        <path d="M9.5 17.5h5M10.5 20.5h3" />
        <path d="M12 3a6 6 0 0 0-3.6 10.8c.6.5 1.1 1.2 1.1 2h5c0-.8.5-1.5 1.1-2A6 6 0 0 0 12 3Z" />
      </svg>
    ),
  },
  {
    name: 'Anyone',
    sub: 'With a vision',
    icon: (
      <svg viewBox="0 0 24 24" width="30" height="30" {...gp}>
        <circle cx="12" cy="8" r="3.4" />
        <path d="M5.6 19.5a6.4 6.4 0 0 1 12.8 0" />
      </svg>
    ),
  },
];

// ── left column ─────────────────────────────────────────────────────────────────────────────────
function HeroBadge() {
  return (
    <div className="h-in-fade inline-flex items-center rounded-full border border-[var(--h-line-2)] bg-[rgba(255,255,255,0.03)] px-4 py-2 [animation-delay:40ms]">
      <span className="text-[13.5px] font-medium tracking-[-0.005em] text-[var(--h-ink)]">
        Sagenex Builder Program
      </span>
    </div>
  );
}

function FeatureCard({ icon, title, desc }: { icon: ReactNode; title: string; desc: string }) {
  return (
    <div className="h-feature flex items-start gap-3.5 p-3.5">
      <span className="h-icon grid h-11 w-11 shrink-0 place-items-center rounded-[12px]">{icon}</span>
      <span className="min-w-0">
        <span className="block text-[14.5px] font-semibold text-[var(--h-ink)]">{title}</span>
        <span className="mt-0.5 block text-[12.5px] leading-[1.5] text-[var(--h-muted)]">{desc}</span>
      </span>
    </div>
  );
}

function HeroIntro() {
  return (
    <div className="relative z-[1] min-w-0 max-w-[35rem]">
      <HeroBadge />

      <h1
        id="page-title"
        tabIndex={-1}
        className="mt-5 font-sans text-[clamp(2rem,min(4.4vw,6.4vh),3.6rem)] font-bold leading-[1.03] tracking-[-0.03em] text-[var(--h-ink)] focus:outline-none"
      >
        <span className="h-in block [animation-delay:120ms]">We Build.</span>
        <span className="h-in block [animation-delay:210ms]">You Grow.</span>
        <span className="h-in block text-[var(--h-crimson)] [animation-delay:300ms]">Together.</span>
      </h1>

      <p className="h-in mt-4 max-w-[35rem] text-pretty text-[clamp(0.94rem,0.9rem+0.3vw,1.1rem)] leading-[1.6] text-[var(--h-sub)] [animation-delay:400ms]">
        The Sagenex Builder Program empowers businesses with custom tech solutions and expert
        support from our in-house engineering team.
      </p>
    </div>
  );
}

// Feature cards + CTAs — a separate grid item so the mobile stack slots the visual cluster
// between the paragraph and these actions (desktop: same left column, second row).
function HeroActions() {
  return (
    <div className="relative z-[1] min-w-0 max-w-[35rem] lg:col-start-1 lg:row-start-2">
      <div className="h-in grid max-w-[40rem] grid-cols-1 gap-3.5 sm:grid-cols-2 [animation-delay:480ms]">
        <FeatureCard
          icon={CodeGlyph}
          title="Custom Tech Solutions"
          desc="Web, Mobile, AI & More"
        />
        <FeatureCard
          icon={SupportGlyph}
          title="Technical Support"
          desc="Reliable. Scalable. Fast."
        />
      </div>

      <div className="h-in mt-5 flex flex-col gap-3.5 sm:flex-row sm:items-center [animation-delay:560ms]">
        <Link
          href={APPLY_PATH}
          className="h-btn-primary inline-flex h-12 w-full items-center justify-center gap-2.5 rounded-[12px] px-7 text-[14.5px] font-semibold sm:w-auto"
        >
          Apply to Build
          <svg className="h-arrow" viewBox="0 0 24 24" width="19" height="19" {...gp} aria-hidden="true">
            <path d="M5 12h14M13 6l6 6-6 6" />
          </svg>
        </Link>
        <Link
          href={PROGRAM_PATH}
          className="h-btn-ghost inline-flex h-12 w-full items-center justify-center gap-3 rounded-[12px] px-6 text-[14.5px] font-semibold sm:w-auto"
        >
          <span className="h-play grid h-7 w-7 place-items-center rounded-full border border-white/10 bg-white/10 text-white">
            <svg viewBox="0 0 24 24" width="11" height="11" fill="currentColor" aria-hidden="true">
              <path d="M7 5.5v13l11-6.5z" />
            </svg>
          </span>
          Learn More
        </Link>
      </div>
    </div>
  );
}

// ── eligibility band · "Who Can Apply?" (dark, closes the hero block) ─────────────────────────────
export function EligibilityBand() {
  return (
    <div className="h-in-fade rounded-[clamp(18px,2vw,26px)] border border-[var(--h-line-2)] bg-[#141013] p-[clamp(1.25rem,2vw,1.75rem)] shadow-[0_44px_90px_-40px_rgba(0,0,0,0.92)] [animation-delay:760ms]">
      <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:gap-10">
        <div className="lg:w-[210px] lg:shrink-0">
          <h2 className="text-[clamp(1.15rem,1rem+0.5vw,1.4rem)] font-semibold tracking-[-0.01em] text-[var(--h-ink)]">
            Who Can Apply?
          </h2>
          <p className="mt-2 max-w-[26ch] text-[13px] leading-[1.55] text-[var(--h-muted)]">
            Open for all Sagenex users and users referred by Sagenex.
          </p>
        </div>
        <ul className="grid flex-1 grid-cols-2 gap-x-6 gap-y-8 sm:grid-cols-3 lg:grid-cols-5 lg:gap-x-6 lg:gap-y-0">
          {AUDIENCES.map((a) => (
            <li key={a.name} className="flex items-start gap-3">
              <span className="mt-0.5 shrink-0 text-[var(--h-crimson)]">{a.icon}</span>
              <span className="min-w-0">
                <span className="block text-[16px] font-semibold leading-snug text-[var(--h-ink)]">{a.name}</span>
                <span className="mt-1 block text-[13.5px] leading-snug text-[var(--h-muted)]">{a.sub}</span>
              </span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

// ── right column · code editor window ──────────────────────────────────────────────────────────
// Decorative mock IDE (aria-hidden). All whitespace is explicit string expressions because the
// body renders with white-space: pre.
function EditorWindow() {
  return (
    <div className="hv-editor" aria-hidden="true">
      <div className="hv-ed-bar">
        <span className="hv-ed-dots">
          <span className="hv-ed-dot" />
          <span className="hv-ed-dot" />
          <span className="hv-ed-dot" />
        </span>
        <span className="hv-ed-tab is-active">builder.js</span>
        <span className="hv-ed-tab">routes.js</span>
        <span className="hv-ed-tab">App.tsx</span>
      </div>
      <div className="hv-ed-body">
        {/* file sidebar — fills the editor's left strip, per reference */}
        <span className="hv-ed-files">
          {['app', 'builder.js', 'routes.js', 'review.js', 'stack.js', 'launch.js', 'support.js', '.env'].map((f, i) => (
            <span key={f} className={`hv-ed-file${i === 1 ? ' is-active' : ''}`}>
              <span className="hv-ed-file-dot" />
              {f}
            </span>
          ))}
        </span>
        <span className="hv-ed-gutter">{'1\n2\n3\n4\n5\n6\n7\n8\n9\n10\n11\n12\n13\n14\n15\n16\n17'}</span>
        <code>
          <span className="hv-k">export</span> <span className="hv-k">async</span>{' '}
          <span className="hv-k">function</span>{' builder(idea) {\n  '}
          <span className="hv-k">const</span>{' review = '}
          <span className="hv-k">await</span>{' sagenex.review(idea);\n\n  '}
          <span className="hv-k">const</span>{' stack = review.strategy({\n    web: '}
          <span className="hv-s">{"'next.js'"}</span>{',\n    mobile: '}
          <span className="hv-s">{"'react-native'"}</span>{',\n    ai: '}
          <span className="hv-s">{"'claude-api'"}</span>{',\n  });\n\n  '}
          <span className="hv-k">const</span>{' product = '}
          <span className="hv-k">await</span>{' stack.build({\n    sprints: '}
          <span className="hv-n">6</span>{',\n    reviews: '}
          <span className="hv-s">{"'weekly'"}</span>{',\n  });\n\n  '}
          <span className="hv-k">await</span>{' product.launch({ support: '}
          <span className="hv-s">{"'24/7'"}</span>{' });\n  '}
          <span className="hv-k">return</span>{' product;\n}'}
        </code>
      </div>
    </div>
  );
}

// ── right column · "Your Vision, Our Technology." card ─────────────────────────────────────────
const VISION_POINTS = [
  'End-to-end Development',
  'Scalable Architecture',
  'Agile & Transparent Process',
  'Ongoing Support',
];

function VisionCard() {
  return (
    <div className="hv-vision" aria-hidden="true">
      <p className="hv-vision-title">
        Your Vision,
        <br />
        Our Technology.
      </p>
      <ul className="hv-vision-list">
        {VISION_POINTS.map((point) => (
          <li key={point} className="hv-vision-row">
            <span className="hv-check">
              <svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="#fff" strokeWidth={3} strokeLinecap="round" strokeLinejoin="round">
                <path d="M5 12.5 10 17.5 19 7" />
              </svg>
            </span>
            {point}
          </li>
        ))}
      </ul>
    </div>
  );
}

// ── right column · phone dashboard mockup ──────────────────────────────────────────────────────
const PHONE_ORDERS: { id: string; status: string; tone: 'ok' | 'warn' | 'idle'; time: string }[] = [
  { id: '#S548', status: 'Completed', tone: 'ok', time: '2m ago' },
  { id: '#S547', status: 'Shipping', tone: 'warn', time: '10m ago' },
  { id: '#S546', status: 'Pending', tone: 'idle', time: '1h ago' },
];

function PhoneMockup() {
  return (
    <div className="hv-phone" aria-hidden="true">
      <div className="hv-ph-screen">
        <div className="hv-ph-status">
          <span>9:41</span>
          <svg viewBox="0 0 46 10" width="46" height="10" fill="currentColor">
            <rect x="0" y="6" width="2.4" height="4" rx="0.6" />
            <rect x="3.6" y="4" width="2.4" height="6" rx="0.6" />
            <rect x="7.2" y="2" width="2.4" height="8" rx="0.6" />
            <rect x="10.8" y="0" width="2.4" height="10" rx="0.6" />
            <path d="M15.6 4.2a8 8 0 0 1 10 0" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
            <path d="M17.5 6.6a5 5 0 0 1 6.2 0" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
            <circle cx="20.6" cy="9" r="1.2" />
            <rect x="29" y="1" width="14" height="8" rx="2.4" fill="none" stroke="currentColor" strokeWidth="1" />
            <rect x="30.6" y="2.6" width="8" height="4.8" rx="1.2" />
            <rect x="43.8" y="3.4" width="1.8" height="3.2" rx="0.9" />
          </svg>
        </div>
        <div className="hv-ph-head">
          Dashboard
          <span className="hv-ph-avatar" />
        </div>
        <div className="hv-ph-rev">
          <div className="hv-ph-rev-top">
            REVENUE
            <span className="hv-ph-pill">▲ 18%</span>
          </div>
          <div className="hv-ph-rev-amt">$12,45,800</div>
          <svg viewBox="0 0 106 30" width="106" height="30" fill="none" aria-hidden="true">
            <polyline
              points="2,26 16,21 31,23 46,15 60,18 75,9 90,13 104,4"
              stroke="#fff"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>
        <p className="hv-ph-label">RECENT ACTIVITY</p>
        <ul className="hv-ph-list">
          {PHONE_ORDERS.map((o) => (
            <li key={o.id} className="hv-ph-row">
              <span className="hv-ph-order">
                Order {o.id}
                <span className={`hv-ph-state is-${o.tone}`}>
                  <span className="hv-ph-dot" />
                  {o.status}
                </span>
              </span>
              <span className="hv-ph-time">{o.time}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

// ── right column · powered-by badge ────────────────────────────────────────────────────────────
const TEAM_AVATARS = ['a12', 'a32', 'a56', 'a68'];

function PoweredByBadge() {
  return (
    <div className="hv-team" aria-hidden="true">
      <div className="hv-team-head">
        <span className="hv-team-icon">
          <svg viewBox="0 0 24 24" width="20" height="20" {...gp} strokeWidth={1.7}>
            <circle cx="9" cy="8.5" r="3" />
            <path d="M3.5 19a5.5 5.5 0 0 1 11 0" />
            <circle cx="16.5" cy="9.5" r="2.4" />
            <path d="M15.5 14.8a4.8 4.8 0 0 1 5.2 4.2" />
          </svg>
        </span>
        <span>
          <span className="hv-team-eyebrow">Powered by</span>
          <span className="hv-team-name">Sagenex Engineering Team</span>
        </span>
      </div>
      <div className="hv-team-row">
        <span className="hv-team-avatars">
          {TEAM_AVATARS.map((a) => (
            <Image key={a} src={`/avatars/${a}.jpg`} alt="" width={40} height={40} className="hv-team-avatar" />
          ))}
          <span className="hv-team-count">15+</span>
        </span>
        <span className="hv-team-caption">
          Experts
          <br />
          On Board
        </span>
      </div>
    </div>
  );
}

// ── section ────────────────────────────────────────────────────────────────────────────────────
export function Hero() {
  return (
    // overflow-x-clip: the visual canvas + watermark may exceed the viewport on narrow screens by
    // design — the section clips them so the page NEVER scrolls horizontally.
    <section aria-labelledby="page-title" className="hero-dark relative overflow-x-clip">
      <div className="h-bg" aria-hidden="true">
        <div className="h-glow-1" />
        <div className="h-glow-2" />
        <div className="h-glow-3" />
        <div className="h-dots" />
        <div className="h-dots-2" />
        <div className="h-vignette" />
        <div className="h-noise" />
      </div>

      {/* vertical paddings live in hero.css (.hero-inner) — they branch on viewport HEIGHT so
          short screens keep the whole hero above the fold */}
      <div className="hero-inner relative z-[1] mx-auto w-full max-w-[1440px] px-[clamp(1rem,3vw,2rem)]">
        {/* 46/54 split — the visual artwork carries slightly more horizontal weight than the text,
            balancing the headline (premium-SaaS hero proportion). */}
        <div className="grid grid-cols-1 items-start gap-x-12 gap-y-7 lg:grid-cols-[minmax(0,46fr)_minmax(0,54fr)]">
          <HeroIntro />
          {/* product visual — one 640×560 coordinate space scaled as a single unit (hero.css).
              Mobile-first: an IN-FLOW centered block between the paragraph and the actions, with
              its wrapper margin reserving exactly the scaled height. Desktop (lg+): right column,
              spanning both text rows. min-w-0 + the section's overflow-x-clip guarantee
              containment at every width. */}
          <div className="hero-visual-slot flex min-w-0 justify-center lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:justify-end">
            <div className="hero-visual">
              {/* watermark + dot grids live in the canvas so they always overlap the cluster
                  the same way (viewport-independent) */}
              <div className="hv-mascot" aria-hidden="true" />
              <div className="hv-dots-a" aria-hidden="true" />
              <div className="hv-dots-b" aria-hidden="true" />
              <div className="hv-backdrop" aria-hidden="true" />
              <EditorWindow />
              <VisionCard />
              <PhoneMockup />
              <PoweredByBadge />
            </div>
          </div>
          <HeroActions />
        </div>
      </div>
    </section>
  );
}
