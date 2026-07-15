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
