'use client';
import { useEffect, useMemo, useRef, useState } from 'react';
import { MotionProvider, MotionConfig, m } from '@/components/motion/lazy';
import { BUILD_TYPES } from '@/features/application/schema';
import { detectTypes, suggestFeatures, scoreApplication, stageIndex, architecture, JOURNEY } from './detect';
import { Workspace, type Analysis } from './workspace';

const EASE = [0.16, 1, 0.3, 1] as const;

// §07 orchestrator. Owns the two pieces of real state — the typed idea and the chosen build type —
// derives the whole analysis from them (memoised, so keystrokes stay cheap), and feeds the story
// column (left) and the AI Builder Workspace (right). The idea/type prefill from /apply?idea=&type=
// closes the loop when a visitor returns from the application.
export function ApplicationExperience() {
  const [idea, setIdea] = useState('');
  const [buildType, setBuildType] = useState('');

  // One-time prefill from the query string (used when the workspace hands off to /apply and back).
  // window.location avoids a useSearchParams Suspense boundary; values are re-validated server-side.
  useEffect(() => {
    const q = new URLSearchParams(window.location.search);
    const t = q.get('type');
    const i = q.get('idea');
    if (i) setIdea(i.slice(0, 1000));
    if (t && (BUILD_TYPES as readonly string[]).includes(t)) setBuildType(t);
  }, []);

  const analysis = useMemo<Analysis>(() => {
    const types = detectTypes(idea);
    return {
      types,
      features: suggestFeatures(idea),
      score: scoreApplication(idea, buildType),
      arch: architecture(types),
    };
  }, [idea, buildType]);

  const stage = stageIndex(idea, buildType, analysis.score.value);

  return (
    <MotionProvider>
      <MotionConfig reducedMotion="user">
        <div className="mt-14 grid gap-12 lg:grid-cols-[minmax(0,45fr)_minmax(0,55fr)] lg:gap-16">
          <Narrative stage={stage} />
          <Workspace idea={idea} onIdea={setIdea} buildType={buildType} onBuildType={setBuildType} analysis={analysis} />
        </div>
      </MotionConfig>
    </MotionProvider>
  );
}

// ── Left column — the story ──────────────────────────────────────────────────────────────────
const METRICS = [
  { to: 10, suffix: ' min', label: 'Time to apply' },
  { to: 4, suffix: '', label: 'Questions' },
  { to: 5, suffix: ' days', label: 'First response' },
  { to: 6, suffix: '', label: 'Build categories' },
];

function Narrative({ stage }: { stage: number }) {
  return (
    <div className="lg:pt-2">
      <p className="max-w-[46ch] text-[17px] leading-relaxed text-slate">
        Not a form to endure — a short conversation with the team that will build it. Say what you
        want, and watch it take shape as you type.
      </p>

      <dl className="mt-10 grid grid-cols-2 gap-x-8 gap-y-8 border-t border-mist pt-8">
        {METRICS.map((met) => (
          <div key={met.label}>
            <dd className="font-display text-[40px] leading-none text-ink tabular-nums">
              <Counter to={met.to} suffix={met.suffix} />
            </dd>
            <dt className="mt-2 font-mono text-[11px] uppercase tracking-[0.14em] text-slate">{met.label}</dt>
          </div>
        ))}
      </dl>

      <div className="mt-12 border-t border-mist pt-8">
        <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-slate">Your application, in five steps</p>
        <Journey stage={stage} />
      </div>
    </div>
  );
}

// Counts up once when scrolled into view. SSR / no-JS / reduced-motion render the final value.
function Counter({ to, suffix = '' }: { to: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [n, setN] = useState(to);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const el = ref.current;
    if (!el) return;
    let raf = 0;
    let done = false;
    const run = () => {
      const dur = 1100;
      const t0 = performance.now();
      setN(0);
      const tick = (now: number) => {
        const p = Math.min(1, (now - t0) / dur);
        setN(Math.round(to * (1 - Math.pow(1 - p, 3))));
        if (p < 1) raf = requestAnimationFrame(tick);
      };
      raf = requestAnimationFrame(tick);
    };
    const obs = new IntersectionObserver(
      ([e]) => {
        if (e?.isIntersecting && !done) {
          done = true;
          run();
          obs.disconnect();
        }
      },
      { rootMargin: '-10% 0px' },
    );
    obs.observe(el);
    return () => {
      obs.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [to]);

  return (
    <span ref={ref} className="tabular-nums">
      {n}
      {suffix}
    </span>
  );
}

// Vertical journey. The rail fills to the active node and the active marker steps up in size — the
// left column reacting to how far the idea on the right has come.
function Journey({ stage }: { stage: number }) {
  const last = JOURNEY.length - 1;
  return (
    <ol className="relative mt-6 space-y-6 pl-7">
      <span aria-hidden="true" className="absolute bottom-2 left-[6px] top-2 w-px bg-mist" />
      <m.span
        aria-hidden="true"
        className="absolute left-[6px] top-2 w-px origin-top bg-ultramarine"
        style={{ height: 'calc(100% - 1rem)' }}
        initial={false}
        animate={{ scaleY: last ? stage / last : 0 }}
        transition={{ duration: 0.5, ease: EASE }}
      />
      {JOURNEY.map((node, i) => {
        const done = i < stage;
        const current = i === stage;
        return (
          <li key={node} className="relative flex items-center gap-3">
            <m.span
              aria-hidden="true"
              className={`absolute -left-7 rounded-full ${
                current ? 'h-3 w-3 bg-ultramarine' : done ? 'h-2.5 w-2.5 bg-ultramarine' : 'h-2.5 w-2.5 border border-mist bg-paper'
              }`}
              initial={false}
              animate={{ scale: current ? [1, 1.25, 1] : 1 }}
              transition={{ duration: 0.4, ease: EASE }}
            />
            <span className={`text-[15px] ${current ? 'font-medium text-ink' : done ? 'text-ink' : 'text-slate'}`}>{node}</span>
            {current && <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-copper">Now</span>}
          </li>
        );
      })}
    </ol>
  );
}
