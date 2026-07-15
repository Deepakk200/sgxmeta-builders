'use client';
import { useEffect, useRef, useState, type ReactNode } from 'react';
import { m, AnimatePresence, MotionConfig, MotionProvider } from '@/components/motion/lazy';
import { Container } from '@/components/layout/container';
import { Display } from '@/components/typography/display';

// §06 — Featured Showcase. The ONLY inverted section (--ink bg, --paper text, --ink-soft raised).
// Six product surfaces drawn entirely in DOM + SVG. On desktop with motion allowed the section PINS
// (position: sticky, 100svh panels) and maps natural scroll to the active surface — no scroll-jacking.
// Tablet / mobile / reduced-motion fall back to a keyboard-driven tablist with touch swipe.
//
// SIZING: every surface is authored on a fixed *design canvas* (its true device aspect ratio) and
// scaled with transform to FILL the measured stage (ResizeObserver) — so nothing floats in empty
// space, proportions are preserved, and type/padding/charts all scale together. The canvas is always
// ≥ the rendered size, so we only ever scale DOWN (crisp). No hardcoded rendered dimensions.

const EASE = [0.16, 1, 0.3, 1] as const;
const STEP_VH = 80; // scroll distance per surface in pinned mode

const FRAME =
  'relative overflow-hidden rounded border bg-ink-soft [border-color:color-mix(in_srgb,var(--mist)_24%,transparent)] shadow-[inset_0_1px_0_rgba(255,255,255,0.06)]';
const HAIR = '[border-color:color-mix(in_srgb,var(--mist)_16%,transparent)]';
const DIM = 'bg-[rgba(255,255,255,0.09)]';
const DIMMER = 'bg-[rgba(255,255,255,0.05)]';
const MUTED = 'text-[#8a93a3]';
const GREEN = 'text-[color:var(--signal-green)]';

// ── viewport-aware scaling utilities ───────────────────────────────────────────────────────────
function useMeasure() {
  const ref = useRef<HTMLDivElement>(null);
  const [size, setSize] = useState({ w: 0, h: 0 });
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const ro = new ResizeObserver((entries) => {
      const cr = entries[0]?.contentRect;
      if (cr) setSize({ w: cr.width, h: cr.height });
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, []);
  return [ref, size] as const;
}

// Fits a design-canvas (dw × dh) into the measured stage, preserving aspect ratio, as large as the
// fill factor allows. Only ever scales down (capped just above 1 for safety), so text stays crisp.
function DeviceStage({ surfaceKey, dw, dh, fill, children }: { surfaceKey: string; dw: number; dh: number; fill: number; children: ReactNode }) {
  const [stageRef, stage] = useMeasure();
  const raw = stage.w && stage.h ? Math.min(stage.w / dw, stage.h / dh) * fill : fill;
  const scale = Math.max(0.2, Math.min(raw, 1.12));
  const rw = Math.round(dw * scale);
  const rh = Math.round(dh * scale);
  return (
    // stageRef measures the true container; the sized box is taken out of flow (absolute) so an
    // oversized design canvas can never force width back up the ancestor chain.
    <div ref={stageRef} className="relative h-full w-full overflow-hidden">
      <div className="absolute inset-0 flex items-center justify-center">
        <AnimatePresence mode="wait">
          <m.div
            key={surfaceKey}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.32, ease: EASE }}
            className="shrink-0 transition-[width,height] duration-300 ease-out"
            style={{ width: rw || Math.round(dw * fill), height: rh || Math.round(dh * fill) }}
          >
            <div className="origin-top-left transition-transform duration-300 ease-out" style={{ width: dw, height: dh, transform: `scale(${scale})` }}>
              {children}
            </div>
          </m.div>
        </AnimatePresence>
      </div>
    </div>
  );
}

// ── shared primitives (authored in design px; scaled by DeviceStage) ────────────────────────────
function Bars({ widths }: { widths: number[] }) {
  return (
    <div className="space-y-2">
      {widths.map((w, i) => (
        <div key={i} className={`h-2.5 rounded-sm ${DIM}`} style={{ width: `${w}%` }} />
      ))}
    </div>
  );
}

const AV_TONES = ['bg-ultramarine text-paper', 'bg-copper text-paper', 'bg-[rgba(255,255,255,0.16)] text-paper'];
function Avatar({ name, i = 0, size = 30 }: { name: string; i?: number; size?: number }) {
  const initials = name.split(' ').map((p) => p[0]).join('').slice(0, 2).toUpperCase();
  return (
    <span
      className={`grid shrink-0 place-items-center rounded-full font-mono ${AV_TONES[i % AV_TONES.length]}`}
      style={{ height: size, width: size, fontSize: Math.round(size * 0.36) }}
    >
      {initials}
    </span>
  );
}

function Tag({ children, tone = 'mist' }: { children: ReactNode; tone?: 'mist' | 'brand' | 'green' }) {
  const cls =
    tone === 'brand'
      ? 'border-ultramarine text-paper bg-[color:var(--ultramarine-veil)]'
      : tone === 'green'
        ? `border-[color:var(--signal-green)] ${GREEN}`
        : `${HAIR} ${MUTED} border`;
  return <span className={`rounded-sm border px-2 py-0.5 font-mono text-[11px] uppercase tracking-[0.1em] ${cls}`}>{children}</span>;
}

function Kpi({ label, value, delta, up = true }: { label: string; value: string; delta: string; up?: boolean }) {
  return (
    <div className={`flex flex-col justify-between rounded border p-4 ${HAIR}`}>
      <div className={`font-mono text-[12px] uppercase tracking-[0.12em] ${MUTED}`}>{label}</div>
      <div className="mt-2 text-[28px] font-medium leading-none text-paper tabular-nums">{value}</div>
      <div className={`mt-1 font-mono text-[12px] ${up ? GREEN : 'text-copper'}`}>{delta}</div>
    </div>
  );
}

function Progress({ pct, tone = 'brand' }: { pct: number; tone?: 'brand' | 'copper' }) {
  return (
    <div className={`h-1.5 w-full overflow-hidden rounded-sm ${DIMMER}`}>
      <div className={`h-full ${tone === 'brand' ? 'bg-ultramarine' : 'bg-copper'}`} style={{ width: `${pct}%` }} />
    </div>
  );
}

function AreaChart({ points, className = 'h-full' }: { points: string; className?: string }) {
  return (
    <svg viewBox="0 0 120 52" preserveAspectRatio="none" className={`w-full ${className}`} aria-hidden="true">
      <polygon points={`0,52 ${points} 120,52`} fill="var(--ultramarine)" fillOpacity="0.1" />
      <polyline points={points} fill="none" stroke="var(--ultramarine)" strokeWidth="1.4" vectorEffect="non-scaling-stroke" />
    </svg>
  );
}

function BarChart({ bars }: { bars: number[] }) {
  return (
    <div className="flex h-full items-end gap-1.5">
      {bars.map((h, i) => (
        <div key={i} className={`flex-1 rounded-sm ${i === bars.length - 2 ? 'bg-copper' : 'bg-ultramarine'}`} style={{ height: `${h}%`, opacity: 0.85 }} />
      ))}
    </div>
  );
}

// ── surfaces — each fills h-full w-full of its design canvas ─────────────────────────────────────
// 01 · Laptop — project board.
function Laptop() {
  const cols: [string, [string, string, string][]][] = [
    ['To do', [['Migrate auth provider', 'Ravi Shah', 'p1'], ['Billing webhook retries', 'Mia Lund', 'p2']]],
    ['In progress', [['Dispatch map v2', 'Leo Diaz', 'p1'], ['CSV exports', 'Sam Ito', 'p3']]],
    ['Shipped', [['Onboarding flow', 'Ana Ruiz', 'done'], ['Audit log', 'Mia Lund', 'done']]],
  ];
  return (
    <div className="flex h-full w-full flex-col">
      <div className={`${FRAME} min-h-0 flex-1`}>
        <div className="flex h-full">
          <aside className={`hidden w-[22%] flex-col gap-4 border-r p-5 sm:flex ${HAIR}`}>
            <div className="flex items-center gap-2">
              <span className="h-5 w-5 rounded bg-ultramarine" />
              <span className="font-mono text-[13px] uppercase tracking-[0.12em] text-paper">Atlas</span>
            </div>
            <div className="mt-1"><Bars widths={[80, 60, 70, 52, 64, 48]} /></div>
            <div className={`mt-auto rounded border p-3 ${HAIR}`}>
              <div className={`font-mono text-[10px] uppercase tracking-[0.12em] ${MUTED}`}>Sprint 14</div>
              <div className="mt-2"><Progress pct={72} /></div>
            </div>
          </aside>
          <main className="flex min-w-0 flex-1 flex-col p-5">
            <div className={`flex items-center justify-between gap-3 border-b pb-3 ${HAIR}`}>
              <div className="flex items-center gap-3">
                <span className="h-2.5 w-16 rounded-sm bg-ultramarine" />
                <span className={`h-2.5 w-12 rounded-sm ${DIM}`} />
                <span className={`h-2.5 w-12 rounded-sm ${DIM}`} />
              </div>
              <div className="flex items-center gap-3">
                <div className="flex -space-x-2">
                  {['Ravi Shah', 'Mia Lund', 'Leo Diaz', 'Ana Ruiz'].map((n, i) => (
                    <Avatar key={n} name={n} i={i} size={26} />
                  ))}
                </div>
                <span className="rounded bg-ultramarine px-3 py-1.5 font-mono text-[11px] uppercase tracking-[0.12em] text-paper">New</span>
              </div>
            </div>
            <div className="mt-4 grid min-h-0 flex-1 grid-cols-3 gap-4">
              {cols.map(([title, cards]) => (
                <div key={title} className="flex flex-col gap-2.5">
                  <div className={`flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.12em] ${MUTED}`}>
                    <span>{title}</span>
                    <span>{cards.length}</span>
                  </div>
                  {cards.map(([t, who, tag]) => (
                    <div key={t} className={`rounded border p-3 ${HAIR}`}>
                      <div className="text-[13px] leading-snug text-paper">{t}</div>
                      <div className="mt-3 flex items-center justify-between">
                        <Avatar name={who} i={t.length} size={22} />
                        <Tag tone={tag === 'p1' ? 'brand' : tag === 'done' ? 'green' : 'mist'}>{tag}</Tag>
                      </div>
                    </div>
                  ))}
                </div>
              ))}
            </div>
          </main>
        </div>
      </div>
      <div className={`mx-auto h-3 w-[110%] -translate-x-[5%] rounded-b border ${HAIR} bg-ink-soft`} />
    </div>
  );
}

// 02 · Desktop — operations dashboard.
const OPS_CHART = '0,40 12,38 24,42 36,30 48,33 60,24 72,28 84,16 96,20 108,10 120,14';
function OpsDesktop() {
  const feed: [string, string, string][] = [
    ['Leo Diaz', 'closed incident #4021', '2m'],
    ['System', 'deploy succeeded · v2.14', '9m'],
    ['Mia Lund', 'approved 3 payouts', '18m'],
    ['Ana Ruiz', 'invited 2 teammates', '31m'],
  ];
  return (
    <div className={`${FRAME} flex h-full w-full flex-col p-6`}>
      <div className="grid grid-cols-4 gap-4">
        <Kpi label="Uptime" value="99.98%" delta="+0.02%" />
        <Kpi label="Requests" value="1.4M" delta="+6.1%" />
        <Kpi label="p95" value="182ms" delta="−12ms" up={false} />
        <Kpi label="Errors" value="0.04%" delta="−0.01%" />
      </div>
      <div className="mt-4 grid min-h-0 flex-1 grid-cols-[1.5fr_1fr] gap-4">
        <div className={`flex min-h-0 flex-col rounded border p-4 ${HAIR}`}>
          <div className="flex items-center justify-between">
            <span className={`font-mono text-[12px] uppercase tracking-[0.12em] ${MUTED}`}>Throughput · 24h</span>
            <Tag tone="green">live</Tag>
          </div>
          <div className="mt-2 min-h-0 flex-1"><AreaChart points={OPS_CHART} /></div>
        </div>
        <div className={`flex min-h-0 flex-col rounded border ${HAIR}`}>
          <div className={`border-b px-4 py-3 font-mono text-[12px] uppercase tracking-[0.12em] ${HAIR} ${MUTED}`}>Activity</div>
          <div className="min-h-0 flex-1">
            {feed.map(([who, what, t], i) => (
              <div key={what} className={`flex items-center gap-3 px-4 py-2.5 ${i < feed.length - 1 ? `border-b ${HAIR}` : ''}`}>
                <Avatar name={who} i={i} size={28} />
                <span className="flex-1 truncate text-[13px] text-paper">
                  <span className="text-paper">{who}</span> <span className={MUTED}>{what}</span>
                </span>
                <span className={`font-mono text-[11px] ${MUTED}`}>{t}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

// 03 · Mobile — notifications, approval, chat (portrait scene, height-fit).
function MobileApp() {
  return (
    <div className="flex h-full w-full items-end justify-center gap-5">
      <div className={`${FRAME} flex h-[86%] w-[46%] flex-col p-4`}>
        <div className={`mb-3 flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.12em] ${MUTED}`}>
          <span>Inbox</span>
          <span className="rounded-full bg-copper px-2 py-0.5 text-paper">3</span>
        </div>
        <div className="flex flex-col gap-3">
          {([['Ana Ruiz', 'sent an approval', 'now'], ['Sam Ito', 'commented on Exports', '4m'], ['System', 'Backup complete', '1h'], ['Leo Diaz', 'mentioned you', '2h']] as [string, string, string][]).map(([n, t, w], i) => (
            <div key={t} className={`flex items-center gap-2.5 rounded border p-2.5 ${HAIR}`}>
              <Avatar name={n} i={i} size={30} />
              <div className="min-w-0 flex-1">
                <div className="truncate text-[13px] text-paper">{n}</div>
                <div className={`truncate text-[11px] ${MUTED}`}>{t}</div>
              </div>
              <span className={`font-mono text-[10px] ${MUTED}`}>{w}</span>
            </div>
          ))}
        </div>
      </div>
      <div className={`${FRAME} flex h-full w-[48%] flex-col p-4`}>
        <div className={`font-mono text-[11px] uppercase tracking-[0.12em] ${MUTED}`}>Approval</div>
        <div className={`mt-3 rounded border p-3 ${HAIR}`}>
          <div className="text-[15px] text-paper">Payout · $4,200</div>
          <div className={`mt-1 text-[11px] ${MUTED}`}>Vendor: Northwind Logistics</div>
          <div className="mt-3 grid grid-cols-2 gap-2">
            <div className="rounded bg-ultramarine py-2 text-center font-mono text-[11px] uppercase tracking-[0.1em] text-paper">Approve</div>
            <div className={`rounded border py-2 text-center font-mono text-[11px] uppercase tracking-[0.1em] ${HAIR} ${MUTED}`}>Deny</div>
          </div>
        </div>
        <div className="mt-auto flex flex-col gap-2.5">
          <div className="ml-auto max-w-[85%] rounded rounded-br-none bg-ultramarine px-3 py-2 text-[12px] text-paper">On it — shipping today.</div>
          <div className={`max-w-[85%] rounded rounded-bl-none border px-3 py-2 text-[12px] text-paper ${HAIR}`}>Thanks, Leo 🙌</div>
          <div className={`mt-2 flex items-center gap-2 rounded-full border px-3 py-2 ${HAIR}`}>
            <span className={`flex-1 text-[11px] ${MUTED}`}>Message…</span>
            <span className="h-5 w-5 rounded-full bg-ultramarine" />
          </div>
        </div>
      </div>
    </div>
  );
}

// 04 · Dashboard — analytics.
const REV_CHART = '0,46 12,42 24,44 36,34 48,36 60,26 72,30 84,18 96,22 108,10 120,12';
function Analytics() {
  return (
    <div className={`${FRAME} flex h-full w-full flex-col p-6`}>
      <div className="grid grid-cols-4 gap-4">
        <Kpi label="Revenue" value="$1.28M" delta="+4.2%" />
        <Kpi label="Active" value="8,410" delta="+2.1%" />
        <Kpi label="Churn" value="1.3%" delta="−0.4%" up={false} />
        <Kpi label="NRR" value="118%" delta="+3.0%" />
      </div>
      <div className="mt-4 grid min-h-0 flex-1 grid-cols-[1.5fr_1fr] gap-4">
        <div className={`flex min-h-0 flex-col rounded border p-4 ${HAIR}`}>
          <div className={`font-mono text-[12px] uppercase tracking-[0.12em] ${MUTED}`}>MRR</div>
          <div className="mt-2 min-h-0 flex-1"><AreaChart points={REV_CHART} /></div>
        </div>
        <div className={`flex min-h-0 flex-col rounded border p-4 ${HAIR}`}>
          <div className={`font-mono text-[12px] uppercase tracking-[0.12em] ${MUTED}`}>Growth</div>
          <div className="mt-2 min-h-0 flex-1"><BarChart bars={[40, 55, 48, 62, 58, 74, 80, 88]} /></div>
        </div>
      </div>
      <div className={`mt-4 rounded border p-4 ${HAIR}`}>
        <div className={`mb-3 flex items-center justify-between font-mono text-[12px] uppercase tracking-[0.12em] ${MUTED}`}>
          <span>Retention</span>
          <span>12 weeks</span>
        </div>
        <div className="grid grid-cols-12 gap-1.5">
          {Array.from({ length: 24 }).map((_, i) => (
            <span key={i} className="aspect-square rounded-[3px] bg-ultramarine" style={{ opacity: 0.12 + ((i * 37) % 9) / 11 }} />
          ))}
        </div>
      </div>
    </div>
  );
}

// 05 · AI Workflow.
const NODES = ['Input', 'Retrieve', 'Reason', 'Tool', 'Output'];
function AiFlow() {
  return (
    <div className={`${FRAME} flex h-full w-full flex-col justify-center gap-5 p-7`}>
      <div className={`rounded border p-4 ${HAIR}`}>
        <div className="flex items-center gap-2.5">
          <span className="h-2 w-2 rounded-full bg-ultramarine" />
          <span className={`font-mono text-[13px] ${MUTED}`}>&gt; Draft a dispatch flow for 40 crews across 3 regions</span>
        </div>
        <div className="mt-4 space-y-2">
          <m.div className={`h-2.5 rounded-sm ${DIM}`} initial={{ width: '20%' }} animate={{ width: ['20%', '92%'] }} transition={{ duration: 1, ease: EASE }} />
          <m.div className={`h-2.5 rounded-sm ${DIM}`} initial={{ width: '20%' }} animate={{ width: ['20%', '74%'] }} transition={{ duration: 1, ease: EASE, delay: 0.12 }} />
        </div>
      </div>
      <div className="grid grid-cols-3 gap-3">
        {([['Create routing rule', 'applied'], ['Add on-call schedule', 'ready'], ['Wire status webhook', 'ready']] as [string, string][]).map(([a, s], i) => (
          <div key={a} className={`flex items-center gap-2.5 rounded border px-3 py-3 ${HAIR}`}>
            <span className={`grid h-5 w-5 place-items-center rounded-full border text-[11px] ${GREEN} border-[color:var(--signal-green)]`}>✓</span>
            <span className="flex-1 text-[13px] leading-tight text-paper">{a}</span>
            <Tag tone={i === 0 ? 'brand' : 'mist'}>{s}</Tag>
          </div>
        ))}
      </div>
      <div className="relative mt-2 flex items-center justify-between">
        <div className="absolute inset-x-0 top-1/2 h-px -translate-y-1/2 bg-ultramarine" />
        <m.span
          className="absolute left-0 top-1/2 z-20 h-2 w-2 -translate-y-1/2 rounded-full bg-copper"
          initial={{ x: 0, opacity: 0 }}
          animate={{ x: '100%', opacity: [0, 1, 1, 0] }}
          transition={{ duration: 1.4, ease: EASE, delay: 0.3 }}
        />
        {NODES.map((n) => (
          <div key={n} className={`relative z-10 rounded border bg-ink-soft px-3 py-2.5 ${HAIR}`}>
            <span className={`font-mono text-[11px] uppercase tracking-[0.1em] ${MUTED}`}>{n}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

// 06 · Browser — admin portal.
function AdminBrowser() {
  const team: [string, string, string][] = [
    ['Ana Ruiz', 'Owner', 'Active'],
    ['Leo Diaz', 'Admin', 'Active'],
    ['Mia Lund', 'Editor', 'Invited'],
    ['Sam Ito', 'Viewer', 'Active'],
    ['Ravi Shah', 'Editor', 'Active'],
  ];
  return (
    <div className={`${FRAME} flex h-full w-full flex-col`}>
      <div className={`flex items-center gap-3 border-b px-4 py-3 ${HAIR}`}>
        <div className="flex gap-2">
          {[0, 1, 2].map((i) => (
            <span key={i} className={`h-2 w-2 rounded-full ${DIM}`} />
          ))}
        </div>
        <div className={`ml-2 rounded border px-4 py-1 font-mono text-[12px] ${HAIR} ${MUTED}`}>sagnex.build/admin/team</div>
        <span className="ml-auto h-6 w-6 rounded-full bg-[rgba(255,255,255,0.12)]" />
      </div>
      <div className="grid min-h-0 flex-1 grid-cols-[1fr_2.4fr]">
        <div className={`flex flex-col gap-1.5 border-r p-4 ${HAIR}`}>
          {['Team', 'Billing', 'Settings', 'API keys', 'Audit log'].map((n, i) => (
            <div key={n} className={`rounded px-3 py-2 text-[13px] ${i === 0 ? 'bg-[color:var(--ultramarine-veil)] text-paper' : MUTED}`}>{n}</div>
          ))}
        </div>
        <div className="flex min-h-0 flex-col p-5">
          <div className="flex items-center justify-between">
            <span className={`font-mono text-[12px] uppercase tracking-[0.12em] ${MUTED}`}>Members</span>
            <Tag tone="brand">5 seats</Tag>
          </div>
          <div className={`mt-3 min-h-0 flex-1 overflow-hidden rounded border ${HAIR}`}>
            {team.map(([n, role, status], i) => (
              <div key={n} className={`grid grid-cols-[1.6fr_1fr_0.8fr] items-center gap-3 px-4 py-3 ${i < team.length - 1 ? `border-b ${HAIR}` : ''}`}>
                <span className="flex items-center gap-2.5 text-[13px] text-paper">
                  <Avatar name={n} i={i} size={26} /> <span className="truncate">{n}</span>
                </span>
                <span className={`text-[12px] ${MUTED}`}>{role}</span>
                <span className={`text-[11px] ${status === 'Active' ? GREEN : 'text-copper'}`}>{status}</span>
              </div>
            ))}
          </div>
          <div className={`mt-4 flex items-center justify-between rounded border p-4 ${HAIR}`}>
            <div>
              <div className={`font-mono text-[11px] uppercase tracking-[0.12em] ${MUTED}`}>Plan · Scale</div>
              <div className="mt-1 text-[15px] text-paper">$480 / mo</div>
            </div>
            <div className="w-40">
              <Progress pct={64} />
              <div className={`mt-1.5 text-right font-mono text-[10px] ${MUTED}`}>64% of quota</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// ── glyphs (drawn, not an icon set) ────────────────────────────────────────────────────────────
const g = { fill: 'none', stroke: 'currentColor', strokeWidth: 1.25, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const };
function GLaptop() { return <svg viewBox="0 0 20 20" className="h-full w-full" {...g}><rect x="4" y="4" width="12" height="8" rx="1" /><path d="M2 16h16" /></svg>; }
function GDesktop() { return <svg viewBox="0 0 20 20" className="h-full w-full" {...g}><rect x="3" y="3" width="14" height="10" rx="1" /><path d="M8 17h4M10 13v4" /></svg>; }
function GMobile() { return <svg viewBox="0 0 20 20" className="h-full w-full" {...g}><rect x="6" y="3" width="8" height="14" rx="1.5" /><path d="M9 14h2" /></svg>; }
function GDash() { return <svg viewBox="0 0 20 20" className="h-full w-full" {...g}><rect x="3" y="3" width="6" height="6" rx="1" /><rect x="11" y="3" width="6" height="6" rx="1" /><rect x="3" y="11" width="6" height="6" rx="1" /><rect x="11" y="11" width="6" height="6" rx="1" /></svg>; }
function GAi() { return <svg viewBox="0 0 20 20" className="h-full w-full" {...g}><circle cx="5" cy="10" r="1.6" /><circle cx="15" cy="6" r="1.6" /><circle cx="15" cy="14" r="1.6" /><path d="M6.5 9l7-2.5M6.5 11l7 2.5" /></svg>; }
function GBrowser() { return <svg viewBox="0 0 20 20" className="h-full w-full" {...g}><rect x="3" y="4" width="14" height="12" rx="1" /><path d="M3 8h14" /></svg>; }

type Surface = { id: string; label: string; blurb: string; dw: number; dh: number; Glyph: () => ReactNode; View: () => ReactNode };
const SURFACES: Surface[] = [
  { id: 'overview', label: 'Overview', blurb: 'Projects, tasks, and boards in one calm place.', dw: 1040, dh: 650, Glyph: GLaptop, View: Laptop },
  { id: 'operations', label: 'Operations', blurb: 'KPIs, live throughput, and the activity feed.', dw: 1040, dh: 650, Glyph: GDesktop, View: OpsDesktop },
  { id: 'mobile', label: 'Mobile', blurb: 'Notifications, approvals, and chat on the go.', dw: 720, dh: 760, Glyph: GMobile, View: MobileApp },
  { id: 'analytics', label: 'Analytics', blurb: 'Revenue, growth, retention — the whole picture.', dw: 1040, dh: 690, Glyph: GDash, View: Analytics },
  { id: 'ai', label: 'AI workflow', blurb: 'A prompt becomes reviewed, applied actions.', dw: 1040, dh: 560, Glyph: GAi, View: AiFlow },
  { id: 'browser', label: 'Admin', blurb: 'Team, roles, and billing in the portal.', dw: 1040, dh: 660, Glyph: GBrowser, View: AdminBrowser },
];
const N = SURFACES.length;

// ── section ─────────────────────────────────────────────────────────────────────────────────────
export function FeaturedShowcase() {
  const [active, setActive] = useState(0);
  const [pinned, setPinned] = useState(false);
  const driverRef = useRef<HTMLDivElement>(null);
  const lastIdx = useRef(0);
  const touchX = useRef<number | null>(null);

  useEffect(() => {
    const wide = window.matchMedia('(min-width: 1024px)');
    const rm = window.matchMedia('(prefers-reduced-motion: reduce)');
    const decide = () => setPinned(wide.matches && !rm.matches);
    decide();
    wide.addEventListener('change', decide);
    rm.addEventListener('change', decide);
    return () => {
      wide.removeEventListener('change', decide);
      rm.removeEventListener('change', decide);
    };
  }, []);

  useEffect(() => {
    if (!pinned) return;
    let raf = 0;
    const read = () => {
      raf = 0;
      const el = driverRef.current;
      if (!el) return;
      const total = el.offsetHeight - window.innerHeight;
      const scrolled = Math.min(Math.max(-el.getBoundingClientRect().top, 0), Math.max(total, 1));
      const idx = Math.min(N - 1, Math.floor((scrolled / Math.max(total, 1)) * N));
      if (idx !== lastIdx.current) {
        lastIdx.current = idx;
        setActive(idx);
      }
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(read);
    };
    read();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [pinned]);

  const select = (i: number) => {
    const idx = Math.min(N - 1, Math.max(0, i));
    if (pinned && driverRef.current) {
      const el = driverRef.current;
      const total = el.offsetHeight - window.innerHeight;
      const y = el.offsetTop + ((idx + 0.5) / N) * total;
      window.scrollTo({ top: y, behavior: 'smooth' });
    } else {
      setActive(idx);
    }
  };

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowDown' || e.key === 'ArrowRight') { e.preventDefault(); select(active + 1); }
    else if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') { e.preventDefault(); select(active - 1); }
    else if (e.key === 'Home') { e.preventDefault(); select(0); }
    else if (e.key === 'End') { e.preventDefault(); select(N - 1); }
  };

  const current = SURFACES[active] ?? SURFACES[0]!;
  const Active = current.View;

  const railColumn = (
    <div className="flex flex-col justify-center">
      <p className={`flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.14em] ${MUTED}`}>
        <span aria-hidden="true" className="h-px w-4 bg-copper" />
        What shipped looks like
      </p>
      <Display as="h2" size={3} id="showcase-title" className="mt-6 text-paper">
        Six surfaces. One system.
      </Display>
      <p className={`mt-4 max-w-[40ch] text-[15px] leading-relaxed ${MUTED}`}>
        One team, one stack, six places it shows up. {pinned ? 'Scroll to move through them.' : 'Tap a surface to explore.'}
      </p>

      <div role="tablist" aria-orientation="vertical" aria-label="Product surfaces" className="mt-10">
        {SURFACES.map((s, i) => {
          const on = i === active;
          const done = i < active;
          const Glyph = s.Glyph;
          return (
            <button
              key={s.id}
              type="button"
              role="tab"
              id={`tab-${s.id}`}
              aria-selected={on}
              aria-controls="showcase-panel"
              tabIndex={on ? 0 : -1}
              onClick={() => select(i)}
              onKeyDown={onKeyDown}
              className="group relative flex w-full items-center gap-4 py-2.5 text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ultramarine"
            >
              <span className="relative flex h-8 w-8 shrink-0 items-center justify-center">
                {i < N - 1 && (
                  <span aria-hidden="true" className={`absolute left-1/2 top-[calc(50%+16px)] h-[calc(100%-8px)] w-px -translate-x-1/2 ${done ? 'bg-ultramarine' : DIMMER}`} />
                )}
                <m.span
                  aria-hidden="true"
                  className={`grid h-8 w-8 place-items-center rounded-full border ${on || done ? 'border-ultramarine text-paper' : `${HAIR} ${MUTED}`}`}
                  animate={{ scale: on ? 1 : 0.92, backgroundColor: on ? 'var(--ultramarine)' : done ? 'color-mix(in srgb, var(--ultramarine) 22%, transparent)' : 'rgba(0,0,0,0)' }}
                  transition={{ duration: 0.3, ease: EASE }}
                >
                  <span className="h-3.5 w-3.5"><Glyph /></span>
                </m.span>
              </span>
              <span className="min-w-0">
                <span className="flex items-baseline gap-2">
                  <span className={`font-mono text-[10px] tracking-[0.14em] ${on ? 'text-copper' : MUTED}`}>{String(i + 1).padStart(2, '0')}</span>
                  <span className={`text-[15px] transition-colors ${on ? 'text-paper' : done ? 'text-paper/80' : `${MUTED} group-hover:text-paper`}`}>{s.label}</span>
                </span>
                <AnimatePresence initial={false}>
                  {on && (
                    <m.span
                      key="blurb"
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.25, ease: EASE }}
                      className={`block overflow-hidden text-[12px] leading-snug ${MUTED}`}
                    >
                      {s.blurb}
                    </m.span>
                  )}
                </AnimatePresence>
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );

  const deviceColumn = (fill: number) => (
    <div
      id="showcase-panel"
      role="tabpanel"
      aria-labelledby={`tab-${current.id}`}
      onTouchStart={(e) => { touchX.current = e.touches[0]?.clientX ?? null; }}
      onTouchEnd={(e) => {
        if (touchX.current == null) return;
        const dx = (e.changedTouches[0]?.clientX ?? 0) - touchX.current;
        if (Math.abs(dx) > 44) select(active + (dx < 0 ? 1 : -1));
        touchX.current = null;
      }}
      className="relative h-full min-h-0 min-w-0"
    >
      <DeviceStage surfaceKey={current.id} dw={current.dw} dh={current.dh} fill={fill}>
        <Active />
      </DeviceStage>
    </div>
  );

  return (
    <section id="showcase" aria-labelledby="showcase-title" className="bg-ink text-paper">
      <MotionProvider>
        <MotionConfig reducedMotion="user">
          {pinned ? (
            <div ref={driverRef} className="relative" style={{ height: `${N * STEP_VH}vh` }}>
              <div className="sticky top-0 h-[100svh]">
                <Container width="shell" className="flex h-full items-stretch">
                  <div className="grid h-full w-full gap-10 py-14 lg:grid-cols-[19rem_minmax(0,1fr)] lg:gap-14">
                    {railColumn}
                    {deviceColumn(0.9)}
                  </div>
                </Container>
              </div>
            </div>
          ) : (
            <div className="py-20 md:py-28">
              <Container width="shell">
                <div className="grid items-center gap-10 lg:grid-cols-[19rem_minmax(0,1fr)] lg:gap-14">
                  {railColumn}
                  {/* No pinning here: a bounded, viewport-relative height. The fit is min(width,height)
                      so wide surfaces fill the width and tall (phone) surfaces fill the height — never
                      overflowing, whatever the surface's proportion. */}
                  <div className="h-[clamp(340px,48svh,560px)]">{deviceColumn(0.95)}</div>
                </div>
              </Container>
            </div>
          )}
        </MotionConfig>
      </MotionProvider>
    </section>
  );
}
