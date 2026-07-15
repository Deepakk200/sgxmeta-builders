'use client';
import { useEffect, useId, useRef, useState } from 'react';
import Link from 'next/link';
import { m, AnimatePresence } from '@/components/motion/lazy';
import { FieldLabel } from '@/components/ui/form';
import { buttonClass } from '@/components/ui/button';
import { APPLY_PATH } from '@/config/routes';
import { isReady, type ProductType, type Score } from './detect';

const EASE = [0.16, 1, 0.3, 1] as const;

// Build-type cards. Labels follow the brief; each maps to a valid /apply schema value
// (features/application/schema BUILD_TYPES) so the handoff prefills a real field.
const BUILD_CARDS: { label: string; value: string; note: string }[] = [
  { label: 'Website', value: 'Website', note: 'Public, fast, owned' },
  { label: 'App', value: 'Mobile app', note: 'Opened every day' },
  { label: 'SaaS', value: 'SaaS', note: 'Multi-tenant product' },
  { label: 'AI', value: 'AI product', note: 'Models put to work' },
  { label: 'Automation', value: 'Automation', note: 'Manual steps, removed' },
  { label: 'Enterprise', value: 'Enterprise', note: 'Holds under load' },
];

const PROMPTS = [
  'A scheduling and dispatch app for 40 field crews across three regions…',
  'A patient portal with appointments, records, and reminders…',
  'A two-sided marketplace with payments, search, and chat…',
  'An internal analytics dashboard the ops team opens every morning…',
];

export type Analysis = { types: ProductType[]; features: string[]; score: Score; arch: string[] };

export function Workspace({
  idea,
  onIdea,
  buildType,
  onBuildType,
  analysis,
}: {
  idea: string;
  onIdea: (v: string) => void;
  buildType: string;
  onBuildType: (v: string) => void;
  analysis: Analysis;
}) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [reduced, setReduced] = useState(true);
  const [analyzing, setAnalyzing] = useState(false);

  useEffect(() => {
    setReduced(window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  }, []);

  // A brief "thinking" pass after the idea settles — one-shot per pause, never looping.
  useEffect(() => {
    if (reduced || idea.trim().length < 8) {
      setAnalyzing(false);
      return;
    }
    setAnalyzing(true);
    const t = window.setTimeout(() => setAnalyzing(false), 750);
    return () => window.clearTimeout(t);
  }, [idea, reduced]);

  // The one signature effect — a faint ultramarine wash that tracks the cursor, well inside the
  // Constitution's 6% luminance limit (the 8% veil is the only tint allowed). Pointer-driven, not
  // ambient; a passive listener (not a JSX handler on a non-interactive div); off under reduced motion.
  useEffect(() => {
    if (reduced) return;
    const el = cardRef.current;
    if (!el) return;
    const move = (e: MouseEvent) => {
      const r = el.getBoundingClientRect();
      el.style.setProperty('--mx', `${((e.clientX - r.left) / r.width) * 100}%`);
      el.style.setProperty('--my', `${((e.clientY - r.top) / r.height) * 100}%`);
    };
    el.addEventListener('mousemove', move, { passive: true });
    return () => el.removeEventListener('mousemove', move);
  }, [reduced]);

  const ready = isReady(idea, buildType);

  return (
    <div
      ref={cardRef}
      className="group/card relative overflow-hidden rounded border border-mist bg-paper-raised shadow-1"
      style={{ '--mx': '50%', '--my': '0%' } as React.CSSProperties}
    >
      {!reduced && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover/card:opacity-100"
          style={{ background: 'radial-gradient(420px circle at var(--mx) var(--my), var(--ultramarine-veil), transparent 60%)' }}
        />
      )}

      <div className="relative">
        <Toolbar idea={idea} />
        <div className="space-y-8 p-6 md:p-7">
          <IdeaField idea={idea} onIdea={onIdea} reduced={reduced} />
          <Analysis analysis={analysis} analyzing={analyzing} hasIdea={idea.trim().length > 0} />
          <ScoreMeter score={analysis.score} active={idea.trim().length > 0} />
          <Architecture arch={analysis.arch} aiActive={analysis.types.includes('AI')} active={idea.trim().length > 0} />
          <BuildTypeCards value={buildType} onSelect={onBuildType} />
          <ContinueBar ready={ready} idea={idea} buildType={buildType} />
        </div>
      </div>
    </div>
  );
}

// ── Toolbar ──────────────────────────────────────────────────────────────────────────────────
function Toolbar({ idea }: { idea: string }) {
  const dirty = idea.trim().length > 0;
  return (
    <div className="flex items-center justify-between gap-4 border-b border-mist px-6 py-3">
      <div className="flex items-center gap-2.5">
        <span className="h-1.5 w-1.5 rounded-full bg-ultramarine" />
        <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-slate">
          AI Builder <span className="text-mist">·</span> Draft
        </span>
      </div>
      <span aria-live="polite" className="flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.14em] text-slate">
        <Check on={dirty} />
        {dirty ? 'Saved · just now' : 'Autosave on'}
      </span>
    </div>
  );
}

// ── Idea field ───────────────────────────────────────────────────────────────────────────────
// Reuses the form label; the textarea auto-grows (smooth height) and shows a crossfading example
// placeholder while empty and unfocused.
function IdeaField({ idea, onIdea, reduced }: { idea: string; onIdea: (v: string) => void; reduced: boolean }) {
  const id = useId();
  const [focused, setFocused] = useState(false);
  const [pi, setPi] = useState(0);

  useEffect(() => {
    if (reduced || idea || focused) return;
    const t = window.setInterval(() => setPi((i) => (i + 1) % PROMPTS.length), 3200);
    return () => window.clearInterval(t);
  }, [reduced, idea, focused]);

  const grow = (el: HTMLTextAreaElement) => {
    el.style.height = 'auto';
    el.style.height = `${Math.min(el.scrollHeight, 320)}px`;
  };

  return (
    <div>
      <FieldLabel htmlFor={id}>Describe what you want built</FieldLabel>
      <div className="relative mt-2">
        <textarea
          id={id}
          rows={3}
          value={idea}
          onChange={(e) => {
            onIdea(e.currentTarget.value);
            grow(e.currentTarget);
          }}
          onFocus={(e) => {
            setFocused(true);
            grow(e.currentTarget);
          }}
          onBlur={() => setFocused(false)}
          aria-describedby={`${id}-hint`}
          className="w-full resize-none rounded border border-mist bg-transparent p-3 text-[15px] leading-relaxed text-ink transition-[height,border-color] duration-200 ease-manifest placeholder:text-slate focus:border-ultramarine focus:outline-none motion-reduce:transition-none"
        />
        {!idea && (
          <div aria-hidden="true" className="pointer-events-none absolute inset-x-3 top-3 text-[15px] leading-relaxed text-slate">
            <AnimatePresence mode="wait">
              <m.span
                key={reduced ? 'static' : pi}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.4, ease: EASE }}
                className="block"
              >
                {PROMPTS[reduced ? 0 : pi]}
              </m.span>
            </AnimatePresence>
          </div>
        )}
      </div>
      <p id={`${id}-hint`} className="mt-2 text-right font-mono text-[11px] text-slate">
        {idea.trim().length} / 1000
      </p>
    </div>
  );
}

// ── Live analysis ────────────────────────────────────────────────────────────────────────────
function Analysis({ analysis, analyzing, hasIdea }: { analysis: Analysis; analyzing: boolean; hasIdea: boolean }) {
  return (
    <div aria-live="polite">
      <FieldLabel>Live analysis</FieldLabel>
      <div className="mt-3 min-h-[2rem]">
        {!hasIdea ? (
          <p className="text-[13px] text-slate">Start typing — we detect the product, features, and shape as you go.</p>
        ) : analyzing ? (
          <Thinking />
        ) : (
          <div className="space-y-4">
            <ChipRow items={analysis.types} tone="active" empty="No category yet — add a few more words." />
            {analysis.features.length > 0 && (
              <div>
                <p className="mb-2 font-mono text-[10px] uppercase tracking-[0.14em] text-slate">Likely features</p>
                <ChipRow items={analysis.features} tone="soft" />
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

function ChipRow({ items, tone, empty }: { items: string[]; tone: 'active' | 'soft'; empty?: string }) {
  if (items.length === 0 && empty) return <p className="text-[13px] text-slate">{empty}</p>;
  const cls = tone === 'active' ? 'border-ultramarine bg-ultramarine-veil text-ink' : 'border-mist text-slate';
  return (
    <div className="flex flex-wrap gap-2">
      <AnimatePresence mode="popLayout">
        {items.map((it, i) => (
          <m.span
            key={it}
            layout
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.24, ease: EASE, delay: Math.min(i, 5) * 0.035 }}
            className={`rounded border px-2.5 py-1 font-mono text-[11px] uppercase tracking-[0.1em] ${cls}`}
          >
            {it}
          </m.span>
        ))}
      </AnimatePresence>
    </div>
  );
}

function Thinking() {
  const rows = [
    { label: 'Understanding product', w: '100%', d: 0 },
    { label: 'Planning architecture', w: '78%', d: 0.12 },
    { label: 'Identifying users', w: '56%', d: 0.24 },
  ];
  return (
    <div className="space-y-2.5">
      {rows.map((r) => (
        <div key={r.label} className="flex items-center gap-3">
          <span className="w-40 shrink-0 font-mono text-[11px] text-slate">{r.label}</span>
          <span className="h-1 flex-1 overflow-hidden bg-mist">
            <m.span
              className="block h-full origin-left bg-ultramarine"
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 0.6, ease: EASE, delay: r.d }}
              style={{ width: r.w }}
            />
          </span>
        </div>
      ))}
    </div>
  );
}

// ── Quality score ────────────────────────────────────────────────────────────────────────────
function ScoreMeter({ score, active }: { score: Score; active: boolean }) {
  return (
    <div>
      <div className="flex items-baseline justify-between">
        <FieldLabel>Application strength</FieldLabel>
        <span className="flex items-baseline gap-2">
          <span className="font-display text-[28px] leading-none text-ink tabular-nums">{active ? score.value : 0}</span>
          <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-slate">{active ? score.label : '—'}</span>
        </span>
      </div>
      <div className="mt-3 h-1 w-full overflow-hidden bg-mist">
        <m.div className="h-full bg-ultramarine" animate={{ width: `${active ? score.value : 0}%` }} transition={{ duration: 0.5, ease: EASE }} />
      </div>
      <p className="mt-2 text-[13px] text-slate">{active ? score.hint : 'Your idea is scored on how clearly a reviewer can picture it.'}</p>
    </div>
  );
}

// ── Architecture preview ─────────────────────────────────────────────────────────────────────
function Architecture({ arch, aiActive, active }: { arch: string[]; aiActive: boolean; active: boolean }) {
  return (
    <div>
      <FieldLabel>Architecture preview</FieldLabel>
      <ol className="relative mt-3 space-y-2.5 pl-4">
        <m.span
          aria-hidden="true"
          className="absolute left-[3px] top-1 bottom-2 w-px origin-top bg-mist"
          initial={{ scaleY: 0 }}
          animate={{ scaleY: active ? 1 : 0 }}
          transition={{ duration: 0.6, ease: EASE }}
        />
        {arch.map((layer, i) => {
          const on = active && (layer !== 'AI' || aiActive);
          return (
            <m.li
              key={layer}
              className="relative flex items-center gap-3"
              initial={{ opacity: 0, x: -4 }}
              animate={{ opacity: active ? 1 : 0.5, x: 0 }}
              transition={{ duration: 0.3, ease: EASE, delay: active ? i * 0.05 : 0 }}
            >
              <span className={`absolute -left-4 h-1.5 w-1.5 -translate-x-px rounded-full ${on ? 'bg-ultramarine' : 'bg-mist'}`} />
              <span className={`text-[13px] ${on ? 'text-ink' : 'text-slate'}`}>{layer}</span>
            </m.li>
          );
        })}
      </ol>
    </div>
  );
}

// ── Build type ───────────────────────────────────────────────────────────────────────────────
function BuildTypeCards({ value, onSelect }: { value: string; onSelect: (v: string) => void }) {
  return (
    <div>
      <FieldLabel>Build type</FieldLabel>
      <div role="radiogroup" aria-label="Build type" className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-3">
        {BUILD_CARDS.map((c) => {
          const active = c.value === value;
          return (
            <button
              key={c.value}
              type="button"
              role="radio"
              aria-checked={active}
              onClick={() => onSelect(active ? '' : c.value)}
              className={`group relative overflow-hidden rounded border p-3 text-left transition-[border-color,transform,background-color] duration-150 ease-manifest hover:-translate-y-0.5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus ${
                active ? 'border-ultramarine bg-ultramarine-veil' : 'border-mist bg-transparent hover:border-strong hover:shadow-1'
              }`}
            >
              <span className="flex items-center justify-between">
                <span className="text-[15px] font-medium text-ink">{c.label}</span>
                <Check on={active} />
              </span>
              <span className="mt-1 block font-mono text-[10px] uppercase tracking-[0.12em] text-slate">{c.note}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}

// ── Continue ─────────────────────────────────────────────────────────────────────────────────
function ContinueBar({ ready, idea, buildType }: { ready: boolean; idea: string; buildType: string }) {
  const href = `${APPLY_PATH}?idea=${encodeURIComponent(idea.trim())}&type=${encodeURIComponent(buildType)}`;
  return (
    <div className="border-t border-mist pt-6">
      {ready ? (
        <Link href={href} className={buttonClass('primary', { className: 'w-full' })}>
          Continue&nbsp;→
        </Link>
      ) : (
        <button type="button" disabled aria-disabled="true" className={buttonClass('primary', { className: 'w-full' })}>
          Continue&nbsp;→
        </button>
      )}
      <p aria-live="polite" className="mt-3 text-center text-[13px] text-slate">
        {ready ? 'Ready — we’ll carry your idea into the application.' : 'Add a build type and a little more detail to continue.'}
      </p>
    </div>
  );
}

// ── Animated check ───────────────────────────────────────────────────────────────────────────
// A small drawn tick, used on save and on card selection. Path draws once when `on` flips true.
function Check({ on }: { on: boolean }) {
  return (
    <svg viewBox="0 0 16 16" className="h-3.5 w-3.5 shrink-0" fill="none" aria-hidden="true">
      <m.path
        d="M3 8.5l3.2 3.2L13 5"
        stroke="var(--ultramarine)"
        strokeWidth={1.75}
        strokeLinecap="round"
        strokeLinejoin="round"
        initial={false}
        animate={{ pathLength: on ? 1 : 0, opacity: on ? 1 : 0 }}
        transition={{ duration: 0.3, ease: EASE }}
      />
    </svg>
  );
}
