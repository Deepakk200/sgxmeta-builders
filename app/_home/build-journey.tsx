import type { CSSProperties, ReactNode } from 'react';
import { Section } from '@/components/layout/section';
import { Display } from '@/components/typography/display';
import { Eyebrow } from '@/components/typography/eyebrow';
import { RevealGroup } from '@/components/motion/reveal';

const v = (o: Record<string, string | number>) => o as CSSProperties;

// ── §04 — What We Build ──────────────────────────────────────────────────────────────────────
// Asymmetric bento on a 12-col grid (single column <lg). Each cell is a real UI surface with a
// MINIATURE LIVE UI ARTIFACT (DOM/SVG, no icons/images), clipped at the cell edge so it reads as a
// window into a product. Artifacts animate ONCE when the bento scrolls into view (RevealGroup →
// .reveal-in drives the CSS in styles/home.css). Hover raises the cell only; it starts no motion.

function Cell({
  className,
  eyebrow,
  name,
  copy,
  i,
  children,
}: {
  className: string;
  eyebrow: string;
  name: string;
  copy: string;
  i: number;
  children: ReactNode;
}) {
  return (
    <div
      style={v({ '--i': i })}
      className={`reveal-item relative flex min-h-[220px] flex-col overflow-hidden rounded border border-mist bg-paper-raised shadow-1 transition duration-150 ease-manifest hover:-translate-y-0.5 hover:[border-color:color-mix(in_srgb,var(--ink)_20%,transparent)] ${className}`}
    >
      <div className="p-5">
        <div className="font-mono text-[10px] uppercase tracking-[0.14em] text-slate">{eyebrow}</div>
        <h3 className="mt-2 text-[20px] font-medium text-ink">{name}</h3>
        <p className="mt-1.5 max-w-[34ch] text-[15px] text-slate">{copy}</p>
      </div>
      <div aria-hidden="true" className="mt-auto px-5 pb-5">
        {children}
      </div>
    </div>
  );
}

function AiArtifact() {
  return (
    <div className="rounded border border-mist bg-paper p-3">
      <div className="font-mono text-[11px] text-slate">&gt; Draft an onboarding flow</div>
      <div className="mt-3 h-px w-full bg-mist">
        <div className="art-think h-full w-full bg-ultramarine" />
      </div>
      <div className="mt-3 space-y-1.5">
        <div className="art-line h-2 w-[92%] rounded-sm bg-mist" style={v({ animationDelay: '400ms' })} />
        <div className="art-line h-2 w-[78%] rounded-sm bg-mist" style={v({ animationDelay: '500ms' })} />
        <div className="art-line h-2 w-[64%] rounded-sm bg-mist" style={v({ animationDelay: '600ms' })} />
      </div>
      <div className="art-chip mt-3 inline-flex items-center gap-1.5 rounded border border-mist px-2 py-1 font-mono text-[10px] text-slate">
        <span className="h-1.5 w-1.5 bg-ultramarine" />
        tool: create_flow
      </div>
    </div>
  );
}

function AppArtifact() {
  return (
    <div className="mx-auto w-[128px] rounded border border-mist bg-paper p-2">
      <div className="space-y-1.5">
        {[0, 1, 2].map((r) => (
          <div key={r} className="flex items-center gap-2">
            <div className="h-6 w-6 rounded-sm bg-mist" />
            <div className="flex-1 space-y-1">
              <div className="h-1.5 w-3/4 bg-mist" />
              <div className="h-1.5 w-1/2 bg-mist" />
            </div>
          </div>
        ))}
      </div>
      <div className="mt-2 flex justify-around border-t border-mist pt-2">
        <span className="h-1 w-4 bg-ultramarine" />
        <span className="h-1 w-4 bg-mist" />
        <span className="h-1 w-4 bg-mist" />
      </div>
    </div>
  );
}

function WebArtifact() {
  return (
    <div className="overflow-hidden rounded border border-mist bg-paper">
      <div className="flex items-center gap-2 border-b border-mist px-3 py-2">
        <span className="h-1.5 w-1.5 rounded-full bg-mist" />
        <span className="h-1.5 w-1.5 rounded-full bg-mist" />
        <span className="h-1.5 w-1.5 rounded-full bg-mist" />
        <span className="ml-2 rounded-sm border border-mist bg-paper-raised px-2 py-0.5 font-mono text-[10px] text-slate">
          sagnex.build
        </span>
      </div>
      <div className="space-y-2 p-4">
        <div className="h-3 w-1/2 bg-mist" />
        <div className="h-1.5 w-4/5 bg-mist" />
        <div className="h-1.5 w-3/5 bg-mist" />
        <div className="mt-1 h-5 w-20 bg-ultramarine" />
      </div>
    </div>
  );
}

function AutoArtifact() {
  return (
    <div className="relative flex items-center justify-between">
      <div className="absolute inset-x-2 top-1/2 h-px -translate-y-1/2 bg-ultramarine" />
      {['Trigger', 'Rule', 'Action'].map((n) => (
        <div
          key={n}
          className="relative z-10 rounded border border-mist bg-paper px-2.5 py-1.5 font-mono text-[10px] uppercase tracking-[0.12em] text-slate"
        >
          {n}
        </div>
      ))}
      <span className="art-dot absolute top-1/2 z-20 block h-1.5 w-1.5 -translate-y-1/2 bg-copper" />
    </div>
  );
}

function EnterpriseArtifact() {
  const rows = [
    ['Owner', 'Full', 'Full'],
    ['Editor', 'Full', 'Read'],
    ['Viewer', 'Read', '—'],
    ['Guest', '—', '—'],
  ];
  return (
    <div className="overflow-hidden rounded border border-mist text-[11px]">
      <div className="grid grid-cols-3 border-b border-mist bg-paper font-mono uppercase tracking-[0.1em] text-slate">
        <div className="px-2 py-1.5">Role</div>
        <div className="px-2 py-1.5">Data</div>
        <div className="px-2 py-1.5">Admin</div>
      </div>
      {rows.map((r, idx) => (
        <div
          key={r[0]}
          className={`grid grid-cols-3 ${idx === 1 ? 'bg-ultramarine-veil' : ''} ${idx < rows.length - 1 ? 'border-b border-mist' : ''}`}
        >
          <div className="px-2 py-1.5 text-ink">{r[0]}</div>
          <div className="px-2 py-1.5 text-slate">{r[1]}</div>
          <div className="px-2 py-1.5 text-slate">{r[2]}</div>
        </div>
      ))}
    </div>
  );
}

const BARS = [40, 55, 48, 62, 58, 70, 66, 78, 72, 84, 80, 92];
function DashArtifact() {
  return (
    <div>
      <div className="flex items-baseline justify-between">
        <div className="text-[28px] font-medium leading-none text-ink">$1.28M</div>
        <div className="font-mono text-[11px] text-slate">+4.2%</div>
      </div>
      <div className="mt-3 flex h-16 items-end gap-1">
        {BARS.map((h, idx) => (
          <div
            key={idx}
            className={`art-bar flex-1 ${idx === 9 ? 'bg-copper' : 'bg-ultramarine'}`}
            style={v({ height: `${h}%`, animationDelay: `${idx * 20}ms` })}
          />
        ))}
      </div>
    </div>
  );
}

export function WhatWeBuild() {
  return (
    <Section id="build" labelledBy="build-title" eyebrow={<Eyebrow>What we build</Eyebrow>}>
      <RevealGroup>
        <div className="reveal-item mt-6" style={v({ '--i': 0 })}>
          <Display as="h2" size={3} id="build-title">
            Six categories. One standard.
          </Display>
        </div>

        <div className="mt-16 grid grid-cols-12 gap-3">
          <Cell i={1} className="col-span-12 lg:col-span-7 lg:row-span-2" eyebrow="AI" name="AI Products" copy="Models put to work inside a product, not a demo.">
            <AiArtifact />
          </Cell>
          <Cell i={2} className="col-span-12 lg:col-span-5" eyebrow="Apps" name="Applications" copy="The tool a team opens every morning.">
            <AppArtifact />
          </Cell>
          <Cell i={3} className="col-span-12 lg:col-span-5" eyebrow="Web" name="Websites" copy="The public face — fast, and owned outright.">
            <WebArtifact />
          </Cell>
          <Cell i={4} className="col-span-12 md:col-span-6 lg:col-span-4" eyebrow="Ops" name="Automation" copy="The manual steps between systems, removed.">
            <AutoArtifact />
          </Cell>
          <Cell i={5} className="col-span-12 md:col-span-6 lg:col-span-4" eyebrow="Scale" name="Enterprise Software" copy="Internal systems that hold up under real load.">
            <EnterpriseArtifact />
          </Cell>
          <Cell i={6} className="col-span-12 lg:col-span-4" eyebrow="Signal" name="Dashboards" copy="The number the business actually runs on, in one place.">
            <DashArtifact />
          </Cell>
        </div>
      </RevealGroup>
    </Section>
  );
}

// ── §05 — Builder Journey ────────────────────────────────────────────────────────────────────
// An editorial index of the six-stage sequence — NOT a timeline. Per the Manifest concept the
// order carries real information, so the numbers stay; but reading order (not a rail, node, or
// connector) is what implies the passage. A split masthead (serif heading left, one paragraph
// right) sits above six columns divided by hairline vertical rules (≥xl) and set at slightly
// different heights for rhythm. Copper is the single accent — the stage marks and the eyebrow rule,
// nothing filled. Hover raises a column 2px, darkens its rule, and lifts its body copy to full ink.
const STAGES = [
  { n: '01', name: 'Idea', meta: 'By referral', copy: 'You submit the problem, not a spec. A referral or an existing Sagnex account is the way in.' },
  { n: '02', name: 'Review', meta: 'Five working days', copy: 'We weigh feasibility, scope, and fit — then tell you plainly whether it belongs here.' },
  { n: '03', name: 'Strategy', meta: 'Written down', copy: 'Architecture, stack, timeline, and cost, agreed in writing before a line is built.' },
  { n: '04', name: 'Build', meta: 'In increments', copy: 'A dedicated team ships in reviewable increments. You watch it take shape, not a black box.' },
  { n: '05', name: 'Launch', meta: 'Deploy & handover', copy: 'We deploy, migrate, hand over the keys, and leave the documentation behind.' },
  { n: '06', name: 'Support', meta: 'After launch', copy: 'The program does not end at launch. What we build stays supported, and stays yours.' },
];
// Subtle vertical stagger (px, ≥xl only). Smaller = higher; a bounded wave, never a stair.
const STAGGER = [24, 48, 0, 40, 12, 32];

export function BuilderJourney() {
  return (
    <Section id="journey" labelledBy="journey-title" eyebrow={<Eyebrow>The journey</Eyebrow>}>
      <RevealGroup>
        {/* Masthead — heading left, one paragraph right. */}
        <div className="mt-6 grid gap-8 md:grid-cols-12">
          <div className="reveal-item md:col-span-7" style={v({ '--i': 0 })}>
            <Display as="h2" size={3} id="journey-title">
              Idea to launch, without the guesswork.
            </Display>
          </div>
          <p
            className="reveal-item max-w-[46ch] text-[17px] leading-relaxed text-slate md:col-span-5 md:col-start-8 md:self-end xl:col-span-4 xl:col-start-9"
            style={v({ '--i': 1 })}
          >
            Every project moves through the same six stages — from the problem you bring us to the
            product you own outright. No stage is skipped, and nothing is built before the plan is
            written down.
          </p>
        </div>

        {/* Six columns. Reading order carries the sequence; hairline rules divide them (≥xl). The
            stagger lives on an inner element so the dividers stay full-height and even. */}
        <ol
          className="reveal-item mt-24 grid grid-cols-1 gap-x-6 gap-y-14 md:mt-32 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 xl:gap-y-0"
          style={v({ '--i': 2 })}
        >
          {STAGES.map((s, i) => (
            <li
              key={s.n}
              style={v({ '--stagger': `${STAGGER[i]}px` })}
              className="group border-mist transition-[border-color] duration-150 ease-manifest xl:border-l xl:pl-6 xl:first:border-l-0 xl:first:pl-0 xl:hover:[border-color:color-mix(in_srgb,var(--ink)_18%,transparent)]"
            >
              <div className="transition-transform duration-150 ease-manifest group-hover:-translate-y-0.5 xl:[padding-top:var(--stagger)]">
                <div aria-hidden="true" className="font-mono text-[11px] tracking-[0.18em] text-copper">
                  {s.n}
                </div>
                <h3 className="mt-4 text-[20px] font-medium leading-tight tracking-[-0.01em] text-ink">
                  {s.name}
                </h3>
                <p className="mt-3 max-w-[32ch] text-[15px] leading-relaxed text-slate transition-colors duration-150 ease-manifest group-hover:text-ink">
                  {s.copy}
                </p>
                <div className="mt-6 font-mono text-[10px] uppercase tracking-[0.16em] text-slate">
                  {s.meta}
                </div>
              </div>
            </li>
          ))}
        </ol>
      </RevealGroup>
    </Section>
  );
}
