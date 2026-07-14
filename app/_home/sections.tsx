import type { CSSProperties, ReactNode } from 'react';
import Link from 'next/link';
import { APPLY_PATH } from '@/config/routes';
import { Section } from '@/components/layout/section';
import { Display } from '@/components/typography/display';
import { Eyebrow } from '@/components/typography/eyebrow';
import { RevealGroup } from '@/components/motion/reveal';

// Stagger index as a CSS var for .reveal-item (styles/home.css).
const stagger = (i: number) => ({ '--i': i }) as CSSProperties;

// ── §02 — Why This Program ───────────────────────────────────────────────────────────────────
// Deliberately quiet: a full-width editorial statement, NOT a feature block. No cards, grid, or
// icons. Content offset to a 7/12 column starting at column 4. Only decoration: the section rule
// above (page-level Hairline) and a 40px copper rule at the eyebrow. Motion: one reveal for the
// statement, one staggered reveal for the fact row — nothing else.
const FACTS = ['Review in 5 days', 'Scoped before built', 'Supported after launch'];

export function WhyThisProgram() {
  return (
    <Section id="program" labelledBy="program-title">
      <div className="lg:grid lg:grid-cols-12">
        <div className="lg:col-span-7 lg:col-start-4">
          <p className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.14em] text-slate">
            <span aria-hidden="true" className="h-px w-10 bg-copper" />
            Why this exists
          </p>

          <RevealGroup className="mt-8">
            <Display as="h2" size={2} id="program-title" className="reveal-item max-w-[24ch] leading-[1.05]">
              Most ideas die in the gap between knowing what to build and having someone to build it.
            </Display>
          </RevealGroup>

          <div className="mt-10 flex max-w-[68ch] flex-col gap-6 text-slate">
            <p>
              The gap is rarely a shortage of ambition. It is a shortage of capacity — the teams, the
              architecture, the timelines, and the true cost of turning an idea into something real.
            </p>
            <p>
              The Builder Program closes that gap. Sagnex takes the idea through review, strategy, build,
              and launch — and stays on after it ships. It is open to existing Sagnex users and anyone
              they refer.
            </p>
          </div>

          <RevealGroup className="mt-12 flex flex-col gap-3 sm:flex-row sm:divide-x sm:divide-mist">
            {FACTS.map((f, i) => (
              <span
                key={f}
                style={stagger(i)}
                className="reveal-item whitespace-nowrap font-mono text-[11px] uppercase tracking-[0.14em] text-slate sm:px-6 sm:first:pl-0"
              >
                {f}
              </span>
            ))}
          </RevealGroup>
        </div>
      </div>
    </Section>
  );
}

// ── §03 — Who Can Apply ──────────────────────────────────────────────────────────────────────
// Two-layer editorial composition: a top row (heading left, one supporting line + hairline right)
// over five equal "museum info" panels — thin border, soft raised fill, 6px radius, hover-only
// motion. The warm accent is --copper (eyebrow rule, the highlighted word, ordinals, category
// labels, the active outline). Icons are inlined outline SVGs (ADR-0003: no icon library). Each
// panel is a real link to /apply, so it is keyboard-reachable with a visible focus ring.
const ICON =
  'h-5 w-5' as const;
function iconAttrs() {
  return {
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 1.5,
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
    className: ICON,
    'aria-hidden': true,
  };
}

const AUDIENCES: { i: string; name: string; copy: string; cat: string; icon: ReactNode }[] = [
  {
    i: '01',
    name: 'Startup',
    copy: 'Pre-product or pre-seed, with a spec and no build team.',
    cat: 'MVP',
    icon: (
      <svg {...iconAttrs()}>
        <path d="M12 3c2.4 1.6 3.8 4.3 3.8 7.4 0 1.9-.6 3.7-1.5 5H9.7c-.9-1.3-1.5-3.1-1.5-5C8.2 7.3 9.6 4.6 12 3Z" />
        <circle cx="12" cy="9.6" r="1.3" />
        <path d="M9.7 15.4 8.4 19M14.3 15.4 15.6 19" />
      </svg>
    ),
  },
  {
    i: '02',
    name: 'Business',
    copy: 'Running on spreadsheets, manual process, and goodwill.',
    cat: 'CRM',
    icon: (
      <svg {...iconAttrs()}>
        <path d="M5 19V12M12 19V6M19 19v-4" />
        <path d="M4 19h16" />
      </svg>
    ),
  },
  {
    i: '03',
    name: 'Creator',
    copy: 'An audience, a product idea, and no engineering.',
    cat: 'SaaS',
    icon: (
      <svg {...iconAttrs()}>
        <circle cx="12" cy="8" r="3.2" />
        <path d="M5.8 19a6.2 6.2 0 0 1 12.4 0" />
      </svg>
    ),
  },
  {
    i: '04',
    name: 'Agency',
    copy: 'Client work you can sell but cannot staff.',
    cat: 'White-label',
    icon: (
      <svg {...iconAttrs()}>
        <rect x="4" y="8" width="16" height="11" rx="1.5" />
        <path d="M9 8V6.6A1.6 1.6 0 0 1 10.6 5h2.8A1.6 1.6 0 0 1 15 6.6V8" />
      </svg>
    ),
  },
  {
    i: '05',
    name: 'Enterprise',
    copy: 'Internal systems that outgrew the department that built them.',
    cat: 'Internal platform',
    icon: (
      <svg {...iconAttrs()}>
        <rect x="6" y="4" width="12" height="16" rx="1" />
        <path d="M9.5 8h.01M14.5 8h.01M9.5 12h.01M14.5 12h.01M10 20v-3h4v3" />
      </svg>
    ),
  },
];

function BuilderPanel({ i, name, copy, cat, icon }: (typeof AUDIENCES)[number]) {
  return (
    <Link
      href={APPLY_PATH}
      className="group flex h-full flex-col rounded-md border border-mist bg-paper-raised px-5 py-6 text-center transition duration-200 ease-manifest hover:-translate-y-1 hover:border-copper hover:bg-[color-mix(in_srgb,var(--ink)_3%,var(--paper-raised))] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus"
    >
      <span className="font-mono text-[11px] tracking-[0.14em] text-copper">{i}</span>
      <span className="mx-auto mt-6 flex h-12 w-12 items-center justify-center rounded-full bg-[rgba(16,19,24,0.04)] text-ink transition-colors duration-200 group-hover:bg-[rgba(16,19,24,0.08)]">
        {icon}
      </span>
      <h3 className="mt-6 font-display text-[24px] leading-tight text-ink">{name}</h3>
      <span aria-hidden="true" className="mx-auto mt-3 h-px w-6 bg-copper" />
      <p className="mx-auto mt-4 max-w-[24ch] text-[15px] leading-relaxed text-slate">{copy}</p>
      <div className="mt-auto flex items-center justify-between pt-6">
        <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-slate transition-colors duration-200 group-hover:text-copper">
          {cat}
        </span>
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth={1.5}
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
          className="h-[18px] w-[18px] text-ink transition-transform duration-200 ease-manifest group-hover:translate-x-1"
        >
          <path d="M5 12h14M13 6l6 6-6 6" />
        </svg>
      </div>
    </Link>
  );
}

export function WhoCanApply() {
  return (
    <Section id="who" labelledBy="who-title">
      <div className="lg:col-span-7">
        <Eyebrow>Who can apply</Eyebrow>
        <Display as="h2" size={2} id="who-title" className="mt-8 max-w-[22ch] leading-[1.02]">
          Five kinds of builders. <span className="font-display-italic italic text-copper">One</span> program.
        </Display>
      </div>

      <ul className="mt-20 grid grid-cols-1 gap-4 md:grid-cols-3 xl:grid-cols-5">
        {AUDIENCES.map((a) => (
          <li key={a.name} className="flex">
            <BuilderPanel {...a} />
          </li>
        ))}
      </ul>

      <div className="mt-16 flex items-center gap-6">
        <span aria-hidden="true" className="h-px flex-1 bg-mist" />
        <p className="text-center font-mono text-[11px] uppercase tracking-[0.14em] text-slate">
          Different starting points. Same outcome: something that lasts.
        </p>
        <span aria-hidden="true" className="h-px flex-1 bg-mist" />
      </div>
    </Section>
  );
}
