'use client';
import { useState } from 'react';
import { m, AnimatePresence, MotionConfig, MotionProvider } from '@/components/motion/lazy';
import { Container } from '@/components/layout/container';
import { Display } from '@/components/typography/display';

// §06 — Featured Showcase. The ONLY inverted section (--ink bg, --paper text, --ink-soft raised).
// A tabbed set of six device/interface mockups drawn entirely in DOM + SVG (no images/3D). Framer:
// layoutId slides the active-tab underline; AnimatePresence mode="wait" crossfades views; the frame
// reserves the tallest view's height so nothing jumps. MotionConfig reducedMotion="user" honors the
// preference. Autoplay: none — the user drives it via a real tablist.

const EASE = [0.16, 1, 0.3, 1] as const;
// Frame: 1px --mist @24% on ink, 4px radius, --ink-soft fill, one 1px inner top highlight @6% white
// (the only glass moment permitted on the site).
const FRAME =
  'relative overflow-hidden rounded border bg-ink-soft [border-color:color-mix(in_srgb,var(--mist)_24%,transparent)] shadow-[inset_0_1px_0_rgba(255,255,255,0.06)]';
const HAIR = '[border-color:color-mix(in_srgb,var(--mist)_16%,transparent)]';
const DIM = 'bg-[rgba(255,255,255,0.09)]';
const DIMMER = 'bg-[rgba(255,255,255,0.05)]';
const MUTED = 'text-[#8a93a3]'; // slate lifted for legibility on ink

function Bars({ widths }: { widths: number[] }) {
  return (
    <div className="space-y-1.5">
      {widths.map((w, i) => (
        <div key={i} className={`h-2 rounded-sm ${DIM}`} style={{ width: `${w}%` }} />
      ))}
    </div>
  );
}

function Laptop() {
  return (
    <div className="mx-auto max-w-[540px]">
      <div className={`${FRAME} aspect-[16/10]`}>
        <div className="flex h-full">
          <div className={`w-1/4 space-y-2 border-r p-3 ${HAIR}`}>
            <Bars widths={[70, 55, 62, 48, 58]} />
          </div>
          <div className="flex-1 p-3">
            <div className={`flex gap-2 border-b pb-2 ${HAIR}`}>
              <div className="h-2 w-10 rounded-sm bg-ultramarine" />
              <div className={`h-2 w-8 rounded-sm ${DIM}`} />
              <div className={`h-2 w-8 rounded-sm ${DIM}`} />
            </div>
            <div className="mt-3 grid grid-cols-3 gap-2">
              {Array.from({ length: 6 }).map((_, i) => (
                <div key={i} className={`h-10 rounded-sm border ${HAIR}`} />
              ))}
            </div>
          </div>
        </div>
      </div>
      <div className={`mx-auto h-1.5 w-[112%] -translate-x-[6%] rounded-b border ${HAIR} bg-ink-soft`} />
    </div>
  );
}

function Desktop() {
  return (
    <div className={`${FRAME} mx-auto max-w-[620px]`}>
      <div className={`flex items-center gap-1.5 border-b px-3 py-2 ${HAIR}`}>
        <span className="h-1.5 w-1.5 rounded-full bg-copper" />
        <span className={`h-1.5 w-1.5 rounded-full ${DIM}`} />
        <span className={`h-1.5 w-1.5 rounded-full ${DIM}`} />
      </div>
      <div className="flex">
        <div className={`w-1/5 space-y-1.5 border-r p-3 ${HAIR}`}>
          <Bars widths={[80, 60, 72, 55]} />
        </div>
        <div className="flex-1 p-3 font-mono text-[11px] leading-relaxed">
          <div>
            <span className={MUTED}>export function</span> <span className="text-paper">slotFor(</span>
          </div>
          <div className="pl-4">
            <span className="text-paper">crew</span>: <span className="text-copper">Crew</span>,
          </div>
          <div className="pl-4">
            <span className="text-paper">day</span>: <span className="text-copper">Date</span>,
          </div>
          <div>
            ): <span className="text-copper">Slot</span> | <span className={MUTED}>null</span> {'{'}
          </div>
          <div className="pl-4">
            <span className={MUTED}>const</span> <span className="text-paper">open</span> = crew.shifts
          </div>
          <div className="pl-8 text-paper">.filter((s) =&gt; s.free)</div>
          <div className="pl-8 text-paper">.at(0);</div>
          <div className="pl-4">
            <span className={MUTED}>return</span> <span className="text-paper">open ?? null</span>;
          </div>
          <div className="text-paper">{'}'}</div>
        </div>
      </div>
      <div className={`flex items-center gap-2 border-t px-3 py-2 font-mono text-[10px] ${HAIR} ${MUTED}`}>
        <span className="text-[color:var(--signal-green)]">✓</span> build succeeded in 1.8s
      </div>
    </div>
  );
}

function Mobile() {
  return (
    <div className="flex justify-center gap-4 pt-4">
      <div className={`${FRAME} mt-6 w-[136px] p-2`}>
        <div className="space-y-2">
          {Array.from({ length: 4 }).map((_, i) => (
            <div key={i} className="flex items-center gap-2">
              <div className={`h-6 w-6 rounded-sm ${DIM}`} />
              <div className="flex-1">
                <Bars widths={[80, 50]} />
              </div>
            </div>
          ))}
        </div>
      </div>
      <div className={`${FRAME} w-[136px] p-2`}>
        <div className={`h-16 rounded-sm ${DIMMER}`} />
        <div className="mt-2">
          <Bars widths={[90, 70, 55]} />
        </div>
        <div className="mt-3 h-7 rounded bg-ultramarine text-center font-mono text-[10px] uppercase leading-7 tracking-[0.14em] text-paper">
          Continue
        </div>
      </div>
    </div>
  );
}

const CHART = '0,44 12,40 24,42 36,30 48,34 60,22 72,26 84,14 96,18 108,8 120,12';
function Dashboard() {
  const tiles = [
    ['Revenue', '$1.28M', '+4.2%'],
    ['Active', '8,410', '+2.1%'],
    ['Churn', '1.3%', '−0.4%'],
  ];
  return (
    <div className={`${FRAME} mx-auto max-w-[620px] p-4`}>
      <div className="grid grid-cols-3 gap-3">
        {tiles.map(([label, val, delta]) => (
          <div key={label} className={`rounded border p-3 ${HAIR}`}>
            <div className={`font-mono text-[10px] uppercase tracking-[0.12em] ${MUTED}`}>{label}</div>
            <div className="mt-1 text-[20px] font-medium text-paper">{val}</div>
            <div className="font-mono text-[10px] text-[color:var(--signal-green)]">{delta}</div>
          </div>
        ))}
      </div>
      <div className="mt-3">
        <svg viewBox="0 0 120 52" preserveAspectRatio="none" className="h-24 w-full">
          <polygon points={`0,52 ${CHART} 120,52`} fill="var(--ultramarine)" fillOpacity="0.08" />
          <polyline points={CHART} fill="none" stroke="var(--ultramarine)" strokeWidth="1.2" />
          <rect x="107" y="6" width="4" height="4" fill="var(--copper)" />
        </svg>
      </div>
      <div className={`mt-3 rounded border ${HAIR}`}>
        {[
          ['Cohort 09', '312', 'Active'],
          ['Cohort 08', '298', 'Active'],
          ['Cohort 07', '276', 'Complete'],
        ].map((r) => (
          <div key={r[0]} className={`grid grid-cols-3 border-b px-3 py-1.5 text-[11px] last:border-0 ${HAIR}`}>
            <span className="text-paper">{r[0]}</span>
            <span className={MUTED}>{r[1]}</span>
            <span className={MUTED}>{r[2]}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

const NODES = ['Input', 'Retrieve', 'Reason', 'Tool', 'Output'];
function AiWorkflow() {
  return (
    <div className={`${FRAME} mx-auto max-w-[620px] p-6`}>
      <div className="relative flex items-center justify-between">
        <div className="absolute inset-x-6 top-1/2 h-px -translate-y-1/2 bg-ultramarine" />
        <m.span
          className="absolute left-6 top-1/2 z-20 h-1.5 w-1.5 -translate-y-1/2 rounded-full bg-copper"
          initial={{ x: 0, opacity: 0 }}
          animate={{ x: 'calc(100% - 3rem)', opacity: [0, 1, 1, 0] }}
          transition={{ duration: 1.3, ease: EASE, delay: 0.2 }}
        />
        {NODES.map((n) => (
          <div key={n} className={`relative z-10 rounded border bg-ink-soft px-2.5 py-2 ${HAIR}`}>
            <div className="flex items-center gap-1.5">
              <span className="h-1.5 w-1.5 rounded-full bg-ultramarine" />
              <span className={`font-mono text-[9px] uppercase tracking-[0.12em] ${MUTED}`}>{n}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function Browser() {
  return (
    <div className={`${FRAME} mx-auto max-w-[620px]`}>
      <div className={`flex items-center gap-2 border-b px-3 py-2 ${HAIR}`}>
        <div className="flex gap-1.5">
          <span className={`h-1.5 w-1.5 rounded-full ${DIM}`} />
          <span className={`h-1.5 w-1.5 rounded-full ${DIM}`} />
          <span className={`h-1.5 w-1.5 rounded-full ${DIM}`} />
        </div>
        <span className={`inline-block h-4 w-16 rounded-sm border ${HAIR}`} />
        <div className={`ml-2 rounded border px-3 py-0.5 font-mono text-[10px] ${HAIR} ${MUTED}`}>sagnex.build</div>
      </div>
      <div className="p-6">
        <div className="mx-auto max-w-[70%] space-y-2 text-center">
          <div className={`mx-auto h-4 w-2/3 rounded-sm ${DIM}`} />
          <div className={`mx-auto h-2 w-4/5 rounded-sm ${DIMMER}`} />
          <div className={`mx-auto h-2 w-3/5 rounded-sm ${DIMMER}`} />
          <div className="mx-auto mt-2 h-6 w-24 rounded bg-ultramarine" />
        </div>
        <div className="mt-6 grid grid-cols-3 gap-3">
          {Array.from({ length: 3 }).map((_, i) => (
            <div key={i} className={`h-12 rounded border ${HAIR}`} />
          ))}
        </div>
      </div>
    </div>
  );
}

const TABS = ['Laptop', 'Desktop', 'Mobile', 'Dashboard', 'AI Workflow', 'Browser'];
const VIEWS = [Laptop, Desktop, Mobile, Dashboard, AiWorkflow, Browser];

export function FeaturedShowcase() {
  const [active, setActive] = useState(0);
  const View = VIEWS[active] ?? Laptop;
  return (
    <section id="showcase" aria-labelledby="showcase-title" className="bg-ink py-24 text-paper md:py-40">
      <Container>
        <p className={`flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.14em] ${MUTED}`}>
          <span aria-hidden="true" className="h-px w-4 bg-copper" />
          What shipped looks like
        </p>
        <Display as="h2" size={3} id="showcase-title" className="mt-6">
          Six surfaces. One system.
        </Display>

        <MotionProvider>
          <MotionConfig reducedMotion="user">
          <div role="tablist" aria-label="Showcase surfaces" className={`mt-12 flex flex-wrap gap-x-6 gap-y-1 border-b ${HAIR}`}>
            {TABS.map((t, i) => {
              const on = i === active;
              return (
                <button
                  key={t}
                  type="button"
                  role="tab"
                  id={`tab-${i}`}
                  aria-selected={on}
                  aria-controls={`panel-${i}`}
                  onClick={() => setActive(i)}
                  className={`relative py-3 font-mono text-[11px] uppercase tracking-[0.14em] transition-colors duration-150 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ultramarine ${on ? 'text-paper' : `${MUTED} hover:text-paper`}`}
                >
                  {t}
                  {on ? (
                    <m.span
                      layoutId="tab-underline"
                      className="absolute inset-x-0 -bottom-px h-0.5 bg-ultramarine"
                      transition={{ duration: 0.25, ease: EASE }}
                    />
                  ) : null}
                </button>
              );
            })}
          </div>

          <div className="relative mt-10 min-h-[380px]">
            <AnimatePresence mode="wait">
              <m.div
                key={active}
                id={`panel-${active}`}
                role="tabpanel"
                aria-labelledby={`tab-${active}`}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 8 }}
                transition={{ duration: 0.25, ease: EASE }}
              >
                <View />
              </m.div>
            </AnimatePresence>
          </div>
          </MotionConfig>
        </MotionProvider>

        <p className={`mt-12 font-mono text-[11px] uppercase tracking-[0.14em] ${MUTED}`}>
          Every build ships with documentation, handover, and support.
        </p>
      </Container>
    </section>
  );
}
