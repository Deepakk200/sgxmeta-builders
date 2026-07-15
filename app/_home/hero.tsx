import type { CSSProperties } from 'react';
import Link from 'next/link';
import { APPLY_PATH, PROGRAM_PATH } from '@/config/routes';
import { Container } from '@/components/layout/container';

// Hero §01 — type-forward, DATA-FREE (Design Constitution, CLAUDE.md). A single centered thesis over
// one honest process visual, "The Passage": an idea travelling Idea → Review → Strategy → Build →
// Launch → Support, each stage labelled with the ARTIFACT it produces (a word, never a metric). No
// numbers anywhere — the headline is the sole focal point; the passage stays quiet and supports it.
// Server Component: ALL motion is CSS (styles/hero.css), one ~2600ms orchestration on mount, then
// absolute stillness. The passage is a metaphor, NOT a progress bar — it carries no percentage; an
// idea simply completes the passage. Reduced-motion renders the final state (idea at rest on Support,
// every node lit, the copper underline drawn).

const v = (o: Record<string, string | number>) => o as CSSProperties;

// Each stage with the artifact it produces. Nouns, not numbers.
const STAGES = [
  { name: 'Idea', word: 'Problem' },
  { name: 'Review', word: 'Fit' },
  { name: 'Strategy', word: 'Plan' },
  { name: 'Build', word: 'Software' },
  { name: 'Launch', word: 'Handover' },
  { name: 'Support', word: 'Partnership' },
] as const;

const PASSAGE_LABEL =
  'The program, stage by stage: Idea produces the problem, Review the fit, Strategy the plan, Build the software, Launch the handover, and Support an ongoing partnership.';

const NAME = 'text-[15px] font-medium leading-tight text-ink';
const WORD = 'font-mono text-[11px] uppercase tracking-[0.14em]';

// ── Zone 2 · The Passage — horizontal (≥ md) ────────────────────────────────────────────────────
function PassageHorizontal() {
  return (
    <div role="img" aria-label={PASSAGE_LABEL} className="relative mx-auto hidden max-w-[1200px] pb-3 md:block">
      {/* stage names */}
      <div className="flex" aria-hidden="true">
        {STAGES.map((s, i) => (
          <span key={s.name} style={v({ '--i': i })} className={`p-item flex-1 text-center ${NAME}`}>
            {s.name}
          </span>
        ))}
      </div>
      {/* ticks connecting name → node */}
      <div className="mt-2 flex" aria-hidden="true">
        {STAGES.map((s, i) => (
          <span key={s.name} className="flex flex-1 justify-center">
            <span style={v({ '--i': i })} className="p-item h-3 w-px bg-mist" />
          </span>
        ))}
      </div>
      {/* nodes row — carries the rail + the travelling idea */}
      <div className="relative flex items-center py-1" aria-hidden="true">
        <span className="p-rail-h absolute left-[8.333%] right-[8.333%] top-1/2 h-px bg-mist" />
        {STAGES.map((s, i) => (
          <span key={s.name} className="flex flex-1 justify-center">
            <span style={v({ '--i': i })} className="p-node relative z-10 block h-[10px] w-[10px] border border-mist bg-paper-raised" />
          </span>
        ))}
        <span className="p-square-h absolute top-1/2 z-20 block h-[10px] w-[10px] -translate-x-1/2 -translate-y-1/2 bg-ultramarine" />
      </div>
      {/* artifact words */}
      <div className="mt-2 flex" aria-hidden="true">
        {STAGES.map((s, i) => (
          <span key={s.name} style={v({ '--i': i })} className={`p-word flex-1 text-center ${WORD}`}>
            {s.word}
          </span>
        ))}
      </div>
      {/* the copper underline — draws as the idea lands */}
      <span aria-hidden="true" className="p-underline-h absolute bottom-0 left-[8.333%] right-[8.333%] h-px bg-copper" />
    </div>
  );
}

// ── Zone 2 · The Passage — vertical (< md) ───────────────────────────────────────────────────────
function PassageVertical() {
  return (
    <div role="img" aria-label={PASSAGE_LABEL} className="relative mx-auto max-w-[420px] md:hidden">
      <span aria-hidden="true" className="p-rail-v absolute left-[5px] top-[8.333%] bottom-[8.333%] w-px bg-mist" />
      <span aria-hidden="true" className="p-underline-v absolute left-[5px] top-[8.333%] bottom-[8.333%] z-[1] w-px bg-copper" />
      <span aria-hidden="true" className="p-square-v absolute left-[5px] top-1/2 z-20 block h-[10px] w-[10px] -translate-x-1/2 -translate-y-1/2 bg-ultramarine" />
      {STAGES.map((s, i) => (
        <div key={s.name} className="relative flex h-[64px] items-center gap-4" aria-hidden="true">
          <span style={v({ '--i': i })} className="p-node relative z-10 block h-[10px] w-[10px] shrink-0 border border-mist bg-paper-raised" />
          <span>
            <span className={`block ${NAME}`}>{s.name}</span>
            <span style={v({ '--i': i })} className={`p-word mt-0.5 block ${WORD}`}>
              {s.word}
            </span>
          </span>
        </div>
      ))}
    </div>
  );
}

export function Hero() {
  return (
    <section aria-labelledby="page-title" className="overflow-hidden pt-16 md:pt-24">
      <Container width="shell" className="w-full">
        {/* ── Zone 1 · the thesis (one centered axis) ── */}
        <div className="mx-auto max-w-[1100px] text-center">
          <p className="hero-fade flex items-center justify-center gap-2.5 font-mono text-[11px] uppercase tracking-[0.14em] text-slate">
            <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-ultramarine" />
            Open to Sagnex users and anyone they refer
          </p>

          <h1
            id="page-title"
            tabIndex={-1}
            className="mx-auto mt-7 text-balance font-display font-normal tracking-[-0.02em] text-ink text-[clamp(2.1rem,7vw,6rem)] leading-[0.95] focus:outline-none"
          >
            <span className="block overflow-hidden pb-[0.05em]">
              <span className="hero-line block" style={{ animationDelay: '80ms' }}>
                An idea is not the hard part.
              </span>
            </span>
            <span className="block overflow-hidden pb-[0.05em]">
              <span className="hero-line block" style={{ animationDelay: '180ms' }}>
                Building it is.
              </span>
            </span>
          </h1>

          <p className="hero-up mx-auto mt-8 max-w-[62ch] text-[19px] leading-[1.6] text-slate" style={{ animationDelay: '420ms' }}>
            The Sagnex Builder Program takes what you want built — a website, an app, a platform, an AI
            product — from first review to launch, and stays on after it ships. Open to existing Sagnex
            users and anyone they refer.
          </p>

          <div className="hero-up mt-10 flex flex-wrap items-center justify-center gap-6" style={{ animationDelay: '520ms' }}>
            <Link
              href={APPLY_PATH}
              className="group relative inline-flex h-[52px] items-center justify-center rounded bg-ultramarine px-7 text-paper transition duration-150 ease-manifest hover:-translate-y-px hover:[background-color:color-mix(in_srgb,var(--ultramarine)_94%,black)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus"
            >
              Apply to build
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-1 left-1/2 h-px w-[60%] -translate-x-1/2 origin-center scale-x-0 bg-copper transition-transform duration-150 ease-manifest group-hover:scale-x-100"
              />
            </Link>
            <Link
              href={PROGRAM_PATH}
              className="relative inline-block border-b border-mist pb-px text-ink after:absolute after:inset-x-0 after:-bottom-px after:h-px after:origin-left after:scale-x-0 after:bg-copper after:transition-transform after:duration-[180ms] after:ease-manifest hover:after:scale-x-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus"
            >
              How the program works
            </Link>
          </div>
        </div>

        {/* ── Zone 2 · The Passage — supports the headline; never competes ── */}
        <div className="mt-24 md:mt-28">
          <PassageHorizontal />
          <PassageVertical />
        </div>
      </Container>
    </section>
  );
}
