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
// The page's ONE quiet beat. The section's own message — ideas die in the GAP; the program CLOSES
// it — is rendered as its spine: a full-width --mist rail with a break at centre (THE IDEA · SOMEONE
// TO BUILD IT) that an --ultramarine bridge closes on scroll-in, a --copper SAGNEX join appearing at
// the seam. That full-width rail is also the compositional fix — it frames the whole width so the
// space reads as composed, not broken. No cards, no icons, no data. Horizontal rail ≥md, vertical
// <md. Motion is CSS-only (the .gap-* classes in styles/home.css): one orchestration on view, then
// still; reduced-motion renders it bridged. The fact row drops its digit. The bridge is decorative —
// the sr-only sentence carries its meaning.
const FACTS = ['Reviewed in days', 'Scoped before built', 'Supported after launch'];

// The Gap → the bridge. Decorative (aria-hidden); the section's sr-only sentence carries the meaning.
function GapBridge() {
  const node = 'gap-node block h-[9px] w-[9px]';
  const label = 'font-mono text-[11px] uppercase tracking-[0.14em] text-slate';
  return (
    <div aria-hidden="true">
      {/* ≥md — a horizontal rail broken at the centre; the bridge draws left→right across it. */}
      <div className="hidden md:block">
        <div className="flex items-center">
          <span className="h-px flex-1 bg-mist" />
          <div className="relative flex w-[100px] items-center justify-between lg:w-[140px]">
            <span className={`relative z-10 ${node}`} />
            <span className="gap-bridge absolute inset-x-0 top-1/2 h-px bg-ultramarine" />
            <span className="gap-join absolute left-1/2 top-1/2 z-20 block h-[9px] w-[9px] -translate-x-1/2 -translate-y-1/2 bg-copper" />
            <span className={`relative z-10 ${node}`} />
          </div>
          <span className="h-px flex-1 bg-mist" />
        </div>
        <div className={`mt-3 flex items-start ${label}`}>
          <span className="flex-1 pr-3 text-right">The idea</span>
          <span className="w-[100px] text-center text-copper lg:w-[140px]">Sagnex</span>
          <span className="flex-1 pl-3 text-left">Someone to build it</span>
        </div>
      </div>

      {/* <md — the same passage rotated: a vertical rail broken at the centre, labels to the right. */}
      <div className="flex gap-4 md:hidden">
        <div className="relative flex h-56 w-[9px] shrink-0 flex-col items-center">
          <span className="w-px flex-1 bg-mist" />
          <span className={node} />
          <div className="relative w-[9px] flex-1">
            <span className="gap-bridge-v absolute inset-y-0 left-1/2 w-px bg-ultramarine" />
            <span className="gap-join absolute left-1/2 top-1/2 z-20 block h-[9px] w-[9px] -translate-x-1/2 -translate-y-1/2 bg-copper" />
          </div>
          <span className={node} />
          <span className="w-px flex-1 bg-mist" />
        </div>
        <div className={`flex h-56 flex-1 flex-col ${label}`}>
          <span className="flex-1" />
          <span className="leading-none">The idea</span>
          <span className="flex flex-1 items-center leading-none text-copper">Sagnex</span>
          <span className="leading-none">Someone to build it</span>
          <span className="flex-1" />
        </div>
      </div>
    </div>
  );
}

export function WhyThisProgram() {
  return (
    <Section id="program" labelledBy="program-title">
      <span className="sr-only">
        The Builder Program bridges the gap between an idea and the team that builds it.
      </span>
      <RevealGroup>
        <div className="reveal-item" style={stagger(0)}>
          <Eyebrow>Why this exists</Eyebrow>
        </div>

        <div className="reveal-item mt-8" style={stagger(1)}>
          <Display as="h2" size={2} id="program-title" className="max-w-[24ch] leading-[1.05]">
            Most ideas die in the gap between knowing what to build and having someone to build it.
          </Display>
        </div>

        {/* The spine — full width, framing the whole measure. */}
        <div className="reveal-item mt-14 md:mt-[72px]" style={stagger(2)}>
          <GapBridge />
        </div>

        <div className="reveal-item mt-14 flex max-w-[68ch] flex-col gap-6 text-slate" style={stagger(3)}>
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

        <ul
          className="reveal-item mt-10 flex max-w-[68ch] flex-col gap-3 sm:flex-row sm:divide-x sm:divide-mist"
          style={stagger(4)}
        >
          {FACTS.map((f) => (
            <li
              key={f}
              className="whitespace-nowrap font-mono text-[11px] uppercase tracking-[0.14em] text-slate sm:px-6 sm:first:pl-0"
            >
              {f}
            </li>
          ))}
        </ul>
      </RevealGroup>
    </Section>
  );
}

// ── §03 — Who Can Apply ──────────────────────────────────────────────────────────────────────
// An editorial DIRECTORY, not a card row: the heading sits in an asymmetric left column and the
// five audiences read DOWN a stacked, hairline-divided index on the right (a top rule + a rule
// between each row). This "table of contents" reading is what separates §03 from §05's numbered
// row — so there are NO ordinals here (the Constitution reserves numbering for the Builder Journey);
// the audiences are an unordered SET. Each row: a small outline SVG + Instrument Serif name (left),
// the one-line description (middle), the category as a Geist Mono label (right). Icons are inlined
// outline SVGs (ADR-0003: no icon library). Each row is a real link to /apply — keyboard-reachable,
// visible focus ring, an --ultramarine-veil wash + arrow nudge on hover.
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

const AUDIENCES: { name: string; copy: string; cat: string; icon: ReactNode }[] = [
  {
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

function AudienceRow({ name, copy, cat, icon, index }: (typeof AUDIENCES)[number] & { index: number }) {
  return (
    <Link
      href={APPLY_PATH}
      style={stagger(index)}
      className="reveal-item group grid grid-cols-1 gap-y-2 border-t border-mist py-6 transition-colors duration-150 ease-manifest hover:bg-[var(--ultramarine-veil)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus md:grid-cols-[13rem_minmax(0,1fr)_auto] md:items-center md:gap-x-8 md:px-4"
    >
      <span className="flex items-center gap-3">
        <span className="text-slate transition-colors duration-150 ease-manifest group-hover:text-copper">{icon}</span>
        <span className="font-display text-[28px] leading-tight text-ink">{name}</span>
      </span>
      <span className="text-[15px] leading-relaxed text-slate">{copy}</span>
      <span className="flex items-center justify-between gap-4 md:justify-end">
        <span className="whitespace-nowrap font-mono text-[11px] uppercase tracking-[0.14em] text-slate transition-colors duration-150 ease-manifest group-hover:text-copper">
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
          className="h-[18px] w-[18px] shrink-0 text-ink transition-transform duration-150 ease-manifest group-hover:translate-x-1"
        >
          <path d="M5 12h14M13 6l6 6-6 6" />
        </svg>
      </span>
    </Link>
  );
}

export function WhoCanApply() {
  return (
    <Section id="who" labelledBy="who-title">
      <div className="lg:grid lg:grid-cols-12 lg:gap-x-8">
        {/* Heading — asymmetric left column; the directory reads down the right. */}
        <div className="lg:col-span-4">
          <Eyebrow>Who can apply</Eyebrow>
          <Display as="h2" size={2} id="who-title" className="mt-8 max-w-[20ch] leading-[1.02]">
            Five kinds of builders. <span className="font-display-italic italic text-copper">One</span> program.
          </Display>
        </div>

        {/* The directory — a stacked, hairline-divided index of audiences (unordered, no ordinals). */}
        <RevealGroup className="mt-12 lg:col-span-8 lg:mt-0">
          {AUDIENCES.map((a, i) => (
            <AudienceRow key={a.name} {...a} index={i} />
          ))}
        </RevealGroup>
      </div>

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
