import type { CSSProperties } from 'react';
import { Section } from '@/components/layout/section';
import { Container } from '@/components/layout/container';
import { Display } from '@/components/typography/display';
import { Eyebrow } from '@/components/typography/eyebrow';
import { RevealGroup } from '@/components/motion/reveal';
import { BuilderOS } from './builder-os';

const v = (o: Record<string, string | number>) => o as CSSProperties;

// ── §04 — What We Build ──────────────────────────────────────────────────────────────────────
// A server-rendered header sits above THE BUILDER OS (builder-os.tsx) — one persistent application
// window that morphs through seven capabilities (Workspace → AI → Applications → Websites →
// Automation → Enterprise → Analytics) as the visitor scrolls. It is NOT six cards; it is one
// product growing. This is the one section where the Constitution's depth rules are relaxed
// (recorded in CLAUDE.md): subtle mesh/grid/noise/glass/parallax, colour still on-brand.
export function WhatWeBuild() {
  return (
    <section id="build" aria-labelledby="build-title" className="bg-paper">
      <Container width="content" className="pt-24 md:pt-40">
        <RevealGroup>
          <div className="reveal-item" style={v({ '--i': 0 })}>
            <Eyebrow>What we build</Eyebrow>
          </div>
          <div className="reveal-item mt-6 grid gap-8 md:grid-cols-12" style={v({ '--i': 1 })}>
            <Display as="h2" size={3} id="build-title" className="md:col-span-7">
              One platform. Every capability.
            </Display>
            <p className="max-w-[46ch] text-[17px] leading-relaxed text-slate md:col-span-5 md:col-start-8 md:self-end">
              AI, applications, websites, automation, enterprise systems, and analytics — not six
              products, but one Builder OS that grows into each capability as you move through it.
            </p>
          </div>
        </RevealGroup>
      </Container>

      <BuilderOS />
    </section>
  );
}

// ── §05 — Builder Journey ────────────────────────────────────────────────────────────────────
// A genuine ORDERED PASSAGE — deliberately a spine, overriding the old "NOT a timeline" note. §03
// is now an unordered directory, so §05 leans fully into sequence so the two never read alike: a
// single 1px --mist rail runs through six nodes, left-to-right on desktop (≥xl) and top-to-bottom
// on mobile (<xl). Each node (10px, 1px --mist border, --paper-raised fill, square) is captioned
// with its copper ordinal, name, meta, and copy. The first node (Idea) is the one --ultramarine
// mark — a restrained "start here"; copper stays hairline-only (ordinals). Motion: the masthead
// reveals, then the six stages stagger in reading order (0.06s). Reduced-motion → full rail, all
// nodes present. The connected nodes are what make this a journey and §03 a directory.
const STAGES = [
  { n: '01', name: 'Idea', meta: 'By referral', copy: 'You submit the problem, not a spec. A referral or an existing Sagnex account is the way in.' },
  { n: '02', name: 'Review', meta: 'Five working days', copy: 'We weigh feasibility, scope, and fit — then tell you plainly whether it belongs here.' },
  { n: '03', name: 'Strategy', meta: 'Written down', copy: 'Architecture, stack, timeline, and cost, agreed in writing before a line is built.' },
  { n: '04', name: 'Build', meta: 'In increments', copy: 'A dedicated team ships in reviewable increments. You watch it take shape, not a black box.' },
  { n: '05', name: 'Launch', meta: 'Deploy & handover', copy: 'We deploy, migrate, hand over the keys, and leave the documentation behind.' },
  { n: '06', name: 'Support', meta: 'After launch', copy: 'The program does not end at launch. What we build stays supported, and stays yours.' },
];

// One node per stage. The first (Idea) carries the single --ultramarine "start" mark; the rest are
// the neutral raised fill. Square (0px) to sit crisply on the hairline rail.
const nodeClass = (first: boolean) =>
  `block h-[10px] w-[10px] border ${first ? 'border-ink bg-ultramarine' : 'border-mist bg-paper-raised'}`;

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
      </RevealGroup>

      <RevealGroup>
        {/* Desktop — a horizontal spine: one rail through six captioned nodes (≥xl). */}
        <div className="relative mt-24 hidden md:mt-28 xl:block">
          <span aria-hidden="true" className="absolute left-[8.333%] right-[8.333%] top-[4px] h-px bg-mist" />
          <ol className="flex">
            {STAGES.map((s, i) => (
              <li
                key={s.n}
                style={v({ '--i': i })}
                className="reveal-item relative flex flex-1 flex-col items-center px-3 text-center"
              >
                <span aria-hidden="true" className={`relative z-10 ${nodeClass(i === 0)}`} />
                <span aria-hidden="true" className="mt-6 font-mono text-[11px] tracking-[0.18em] text-copper">
                  {s.n}
                </span>
                <h3 className="mt-3 text-[20px] font-medium leading-tight tracking-[-0.01em] text-ink">{s.name}</h3>
                <span className="mt-2 font-mono text-[10px] uppercase tracking-[0.16em] text-slate">{s.meta}</span>
                <p className="mt-3 max-w-[26ch] text-[15px] leading-relaxed text-slate">{s.copy}</p>
              </li>
            ))}
          </ol>
        </div>

        {/* Mobile/tablet — the same passage as a vertical spine: rail down the left (<xl). */}
        <ol className="relative mt-16 xl:hidden">
          {STAGES.map((s, i) => (
            <li key={s.n} style={v({ '--i': i })} className="reveal-item relative flex gap-5 pb-12 last:pb-0">
              {i < STAGES.length - 1 && (
                <span aria-hidden="true" className="absolute left-[4px] top-[9px] bottom-0 w-px bg-mist" />
              )}
              <span aria-hidden="true" className={`relative z-10 mt-1 shrink-0 ${nodeClass(i === 0)}`} />
              <div className="min-w-0 pb-1">
                <span aria-hidden="true" className="font-mono text-[11px] tracking-[0.18em] text-copper">{s.n}</span>
                <h3 className="mt-2 text-[20px] font-medium leading-tight tracking-[-0.01em] text-ink">{s.name}</h3>
                <span className="mt-1 block font-mono text-[10px] uppercase tracking-[0.16em] text-slate">{s.meta}</span>
                <p className="mt-3 max-w-[46ch] text-[15px] leading-relaxed text-slate">{s.copy}</p>
              </div>
            </li>
          ))}
        </ol>
      </RevealGroup>
    </Section>
  );
}
