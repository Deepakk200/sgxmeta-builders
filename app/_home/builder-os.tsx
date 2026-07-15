'use client';
import { useEffect, useId, useRef, useState, type CSSProperties, type ReactNode } from 'react';
import { m, AnimatePresence, MotionConfig, MotionProvider } from '@/components/motion/lazy';

// §04 — What We Build · THE BUILDER OS.
// One persistent application window that EVOLVES as the visitor scrolls — never a card grid, never a
// screen swap. The chrome (nav rail · workspace · context panel · activity timeline) stays mounted;
// only the panes morph, stage by stage, so it reads as a single product growing new capabilities:
//   Workspace → AI Assistant → Applications → Websites → Automation → Enterprise → Analytics.
//
// Desktop (≥1024, motion allowed): the section PINS (sticky, 100svh) and maps natural scroll to the
// active stage — no scroll-jacking. A continuous 0..1 progress drives the timeline + a light mouse
// parallax through CSS vars (no per-frame React renders). Tablet / mobile / reduced-motion fall back
// to a keyboard-driven module tablist with touch-swipe, everything visible, nothing pinned.
//
// NOTE: this is the ONE section where the Design Constitution's depth rules are relaxed (recorded in
// CLAUDE.md): a soft mesh, a faint grid, fine noise, glass panels, and a subtle parallax are allowed
// here. Colour stays on-brand — ultramarine is the only data/active fill, copper the hairline accent.

const EASE = [0.16, 1, 0.3, 1] as const;
const STEP_VH = 62; // scroll distance per stage while pinned
const v = (o: Record<string, string | number>) => o as CSSProperties;

// ── shared pane primitives ──────────────────────────────────────────────────────────────────────
const HAIR = 'border-mist';
const MONO = 'font-mono text-[10px] uppercase tracking-[0.14em] text-slate';
const CARD = 'rounded border border-mist bg-paper-raised';

function PaneHead({ title, chip }: { title: string; chip?: string }) {
  return (
    <div className={`flex items-center justify-between border-b px-4 py-2.5 ${HAIR}`}>
      <span className="text-[13px] font-medium text-ink">{title}</span>
      {chip ? (
        <span className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.12em] text-slate">
          <span className="h-1.5 w-1.5 rounded-full bg-ultramarine" />
          {chip}
        </span>
      ) : null}
    </div>
  );
}
function Bar({ w, tone = 'mist' }: { w: string; tone?: 'mist' | 'ink' | 'brand' }) {
  return <span className="block h-2 rounded-sm" style={{ width: w, background: tone === 'ink' ? 'var(--ink)' : tone === 'brand' ? 'var(--ultramarine)' : 'var(--mist)' }} />;
}
function Avatar({ n, i = 0, size = 24 }: { n: string; i?: number; size?: number }) {
  const tones = ['bg-ultramarine text-paper-raised', 'bg-copper text-paper-raised', 'bg-[color:var(--ultramarine-veil)] text-ultramarine'];
  return (
    <span className={`grid shrink-0 place-items-center rounded-full font-mono ${tones[i % tones.length]}`} style={{ height: size, width: size, fontSize: Math.round(size * 0.36) }}>
      {n.split(' ').map((p) => p[0]).join('').slice(0, 2).toUpperCase()}
    </span>
  );
}
const rise = (i: number, d = 0.05) => ({ initial: { opacity: 0, y: 6 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.32, ease: EASE, delay: 0.06 + i * d } });

// ── module glyphs (drawn, not an icon set) ───────────────────────────────────────────────────────
const gp = { fill: 'none', stroke: 'currentColor', strokeWidth: 1.3, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const };
const GLYPH: Record<string, ReactNode> = {
  workspace: <svg viewBox="0 0 20 20" {...gp}><rect x="3" y="3" width="6" height="6" rx="1" /><rect x="11" y="3" width="6" height="6" rx="1" /><rect x="3" y="11" width="6" height="6" rx="1" /><rect x="11" y="11" width="6" height="6" rx="1" /></svg>,
  ai: <svg viewBox="0 0 20 20" {...gp}><circle cx="5" cy="10" r="1.6" /><circle cx="15" cy="6" r="1.6" /><circle cx="15" cy="14" r="1.6" /><path d="M6.5 9l7-2.5M6.5 11l7 2.5" /></svg>,
  apps: <svg viewBox="0 0 20 20" {...gp}><rect x="3" y="4" width="14" height="12" rx="1.5" /><path d="M3 8h14M8 8v8" /></svg>,
  web: <svg viewBox="0 0 20 20" {...gp}><rect x="3" y="4" width="14" height="12" rx="1.5" /><path d="M3 8h14" /><circle cx="5.5" cy="6" r="0.4" /></svg>,
  automation: <svg viewBox="0 0 20 20" {...gp}><circle cx="5" cy="5" r="1.6" /><circle cx="15" cy="10" r="1.6" /><circle cx="5" cy="15" r="1.6" /><path d="M6.5 5H11a2 2 0 0 1 2 2v1M6.4 14.4 12 11" /></svg>,
  enterprise: <svg viewBox="0 0 20 20" {...gp}><rect x="5" y="3" width="10" height="14" rx="1" /><path d="M8.5 7h.01M11.5 7h.01M8.5 10h.01M11.5 10h.01M9 17v-3h2v3" /></svg>,
  analytics: <svg viewBox="0 0 20 20" {...gp}><path d="M4 16V9M9 16V5M14 16v-4" /><path d="M3 16h14" /></svg>,
};

// ── stage 0 · Workspace — the base board every capability lives inside ────────────────────────────
function WorkspaceView() {
  const cols: [string, [string, string][]][] = [
    ['Backlog', [['Migrate auth provider', 'p1'], ['CSV exports', 'p3']]],
    ['In progress', [['Dispatch map v2', 'p1'], ['Billing retries', 'p2']]],
    ['Shipped', [['Onboarding flow', 'done'], ['Audit log', 'done']]],
  ];
  return (
    <div className="grid h-full grid-cols-3 gap-3 p-4">
      {cols.map(([title, cards], c) => (
        <div key={title} className="flex min-w-0 flex-col gap-2">
          <div className={`flex items-center justify-between ${MONO}`}><span>{title}</span><span>{cards.length}</span></div>
          {cards.map(([t, tag], r) => (
            <m.div key={t} {...rise(c * 2 + r)} className={`${CARD} p-2.5`}>
              <div className="text-[12px] leading-snug text-ink">{t}</div>
              <div className="mt-2.5 flex items-center justify-between">
                <Avatar n={t} i={r + c} size={20} />
                <span className={`font-mono text-[9px] uppercase tracking-[0.12em] ${tag === 'p1' ? 'text-ultramarine' : tag === 'done' ? 'text-copper' : 'text-slate'}`}>{tag}</span>
              </div>
            </m.div>
          ))}
        </div>
      ))}
    </div>
  );
}

// ── stage 1 · AI — streaming, cited answer + a generated plan ─────────────────────────────────────
function AiView() {
  return (
    <div className="flex h-full flex-col gap-3 p-4">
      <div className="ml-auto max-w-[72%] rounded rounded-br-none bg-ultramarine-veil px-3 py-2 text-[13px] leading-snug text-ink">
        Draft an onboarding flow for new dispatchers.
      </div>
      <div className="flex gap-2.5">
        <Avatar n="S" size={24} />
        <div className="min-w-0 flex-1 space-y-1.5">
          {['92%', '80%', '66%'].map((w, i) => (
            <m.span key={w} className="block h-2 rounded-sm bg-mist" initial={{ width: '12%', opacity: 0.4 }} animate={{ width: w, opacity: 1 }} transition={{ duration: 0.5, ease: EASE, delay: 0.15 + i * 0.12 }} />
          ))}
          <m.div {...rise(6, 0.1)} className={`mt-1 inline-flex items-center gap-1.5 rounded-sm border px-2 py-1 ${HAIR}`}>
            <span className="grid h-3.5 w-3.5 place-items-center rounded-[2px] border border-copper text-[9px] text-copper">✓</span>
            <span className="font-mono text-[10px] text-slate">tool · create_flow</span>
          </m.div>
        </div>
      </div>
      <div className="mt-auto space-y-2">
        {([['Create welcome checklist', 'ready'], ['Assign a mentor', 'ready'], ['Schedule a day-one sync', 'applied']] as [string, string][]).map(([label, s], i) => (
          <m.div key={label} {...rise(i, 0.1)} className={`flex items-center gap-2.5 rounded border px-3 py-2 ${HAIR}`}>
            <span className="grid h-4 w-4 shrink-0 place-items-center rounded-full bg-ultramarine text-[9px] text-paper-raised">✓</span>
            <span className="flex-1 truncate text-[13px] text-ink">{label}</span>
            <span className={`font-mono text-[10px] uppercase tracking-[0.1em] ${i === 2 ? 'text-copper' : 'text-slate'}`}>{s}</span>
          </m.div>
        ))}
      </div>
    </div>
  );
}

// ── stage 2 · Applications — task list + calendar strip ───────────────────────────────────────────
function AppsView() {
  const tasks: [string, string, boolean][] = [
    ['Approve payout · $4,200', 'Due today', false],
    ['Assign crew to route 12', 'M. Torres', true],
    ['Review incident #4021', 'J. Okafor', false],
    ['Close sprint 14', 'Fri', false],
  ];
  return (
    <div className="grid h-full grid-cols-1 sm:grid-cols-[1.5fr_1fr]">
      <ul className={`flex flex-col divide-y divide-mist ${HAIR}`}>
        {tasks.map(([t, meta, done], i) => (
          <m.li key={t} {...rise(i, 0.06)} className={`flex items-center gap-3 px-4 py-3 ${i === 0 ? 'bg-ultramarine-veil' : ''}`}>
            <span className={`grid h-4 w-4 shrink-0 place-items-center rounded-[3px] border ${done ? 'border-ultramarine bg-ultramarine text-paper-raised' : HAIR}`}>{done ? <span className="text-[9px]">✓</span> : null}</span>
            <span className="min-w-0 flex-1">
              <span className={`block truncate text-[13px] ${done ? 'text-slate line-through' : 'text-ink'}`}>{t}</span>
              <span className="block truncate font-mono text-[11px] text-slate">{meta}</span>
            </span>
          </m.li>
        ))}
      </ul>
      <div className={`hidden flex-col gap-2 border-l p-4 sm:flex ${HAIR}`}>
        <span className={MONO}>July</span>
        <div className="grid grid-cols-7 gap-1">
          {Array.from({ length: 28 }).map((_, i) => (
            <span key={i} className={`grid aspect-square place-items-center rounded-[3px] text-[9px] ${i === 13 ? 'bg-ultramarine text-paper-raised' : i === 20 ? 'bg-ultramarine-veil text-ultramarine' : 'text-slate'}`}>{i + 1}</span>
          ))}
        </div>
        <div className={`mt-auto rounded border p-2.5 ${HAIR}`}>
          <div className={MONO}>Timeline</div>
          <div className="mt-2 space-y-1.5">{['70%', '52%', '84%'].map((w) => <Bar key={w} w={w} tone="brand" />)}</div>
        </div>
      </div>
    </div>
  );
}

// ── stage 3 · Websites — responsive preview + components ──────────────────────────────────────────
function WebView() {
  return (
    <div className="grid h-full grid-cols-1 sm:grid-cols-[1.6fr_1fr]">
      <div className="flex min-w-0 flex-col p-4">
        <div className="relative mb-3 h-px w-full bg-mist"><m.span className="absolute inset-y-0 left-0 bg-ultramarine" initial={{ width: 0 }} animate={{ width: '100%' }} transition={{ duration: 0.9, ease: EASE }} /></div>
        <div className={`flex min-h-0 flex-1 flex-col rounded border ${HAIR} p-4`}>
          <div className="flex items-center justify-between">
            <span className="h-2.5 w-12 rounded-sm bg-ink" />
            <div className="flex items-center gap-2"><Bar w="24px" /><Bar w="24px" /><span className="rounded-sm bg-ultramarine px-2 py-0.5 text-[9px] text-paper-raised">Apply</span></div>
          </div>
          <div className="mt-6 max-w-[70%]">
            <div className="font-display text-[24px] leading-[1.05] text-ink">Build what&rsquo;s next.</div>
            <div className="mt-2 space-y-1.5"><Bar w="86%" /><Bar w="60%" /></div>
          </div>
          <div className="mt-auto grid grid-cols-3 gap-2 pt-5">
            {[0, 1, 2].map((c) => <div key={c} className={`rounded border p-2 ${HAIR}`}><span className="mb-1.5 block h-1.5 w-1.5 rounded-full bg-copper" /><Bar w="80%" /></div>)}
          </div>
        </div>
      </div>
      <div className={`hidden flex-col gap-2 border-l p-4 sm:flex ${HAIR}`}>
        <span className={MONO}>Components</span>
        {['Hero', 'Pricing', 'Testimonials', 'Footer'].map((c, i) => (
          <m.div key={c} {...rise(i, 0.06)} className={`flex items-center justify-between rounded border px-2.5 py-2 ${HAIR}`}>
            <span className="text-[12px] text-ink">{c}</span><span className="h-1.5 w-1.5 rounded-full bg-ultramarine" />
          </m.div>
        ))}
        <div className={`mt-auto flex items-center gap-2 ${MONO}`}><span className="h-1.5 w-1.5 rounded-full bg-copper" />98 · Lighthouse</div>
      </div>
    </div>
  );
}

// ── stage 4 · Automation — branching flow + run log ───────────────────────────────────────────────
function AutoNode({ children, accent = false }: { children: ReactNode; accent?: boolean }) {
  return <div className={`rounded border px-3 py-1.5 text-center font-mono text-[10px] uppercase tracking-[0.1em] ${accent ? 'border-ultramarine bg-ultramarine-veil text-ink' : `${HAIR} bg-paper-raised text-slate`}`}>{children}</div>;
}
function AutoView() {
  const log: [string, string, boolean][] = [['#4021 · routed to approver', '2m', true], ['#4020 · auto-posted', '9m', true], ['#4019 · awaiting approval', '12m', false]];
  return (
    <div className="grid h-full grid-cols-1 sm:grid-cols-[1.5fr_1fr]">
      <div className="flex min-w-0 flex-col items-center justify-center gap-0 p-4">
        <AutoNode>Invoice received</AutoNode>
        <div className="relative h-5 w-px bg-mist"><m.span className="absolute left-1/2 h-1.5 w-1.5 -translate-x-1/2 rounded-full bg-copper" initial={{ top: '-10%', opacity: 0 }} animate={{ top: ['-10%', '110%'], opacity: [0, 1, 1, 0] }} transition={{ duration: 1.1, ease: EASE, delay: 0.3 }} /></div>
        <AutoNode accent>Amount &gt; $5k?</AutoNode>
        <div className="grid w-full max-w-[280px] grid-cols-2">
          <span aria-hidden="true" className="col-span-2 mx-auto h-4 w-1/2 border-x border-b border-mist" />
          <div className="flex flex-col items-center gap-2"><span className="h-3 w-px bg-mist" /><AutoNode>Approver</AutoNode></div>
          <div className="flex flex-col items-center gap-2"><span className="h-3 w-px bg-mist" /><AutoNode>Auto-post</AutoNode></div>
        </div>
      </div>
      <div className={`hidden flex-col border-l sm:flex ${HAIR}`}>
        <div className={`px-4 pb-1 pt-3 ${MONO}`}>Executions</div>
        {log.map(([t, at, ok], i) => (
          <m.div key={t} {...rise(i, 0.08)} className={`flex items-center gap-2.5 px-4 py-2 ${i < log.length - 1 ? `border-b ${HAIR}` : ''}`}>
            <span className={`grid h-3.5 w-3.5 place-items-center rounded-full border text-[9px] ${ok ? 'border-ultramarine text-ultramarine' : 'border-copper text-copper'}`}>{ok ? '✓' : '•'}</span>
            <span className="flex-1 truncate text-[12px] text-ink">{t}</span><span className="font-mono text-[10px] text-slate">{at}</span>
          </m.div>
        ))}
      </div>
    </div>
  );
}

// ── stage 5 · Enterprise — roles matrix + audit ───────────────────────────────────────────────────
function EnterpriseView() {
  const cols = ['Read', 'Write', 'Admin', 'Bill'];
  const rows: [string, boolean[]][] = [['Owner', [true, true, true, true]], ['Admin', [true, true, true, false]], ['Editor', [true, true, false, false]], ['Viewer', [true, false, false, false]]];
  return (
    <div className="flex h-full flex-col p-4">
      <div className={`overflow-hidden rounded border ${HAIR}`}>
        <div className={`grid grid-cols-[1.1fr_repeat(4,1fr)] border-b bg-paper ${HAIR} ${MONO}`}><span className="px-3 py-2">Role</span>{cols.map((c) => <span key={c} className="px-1 py-2 text-center">{c}</span>)}</div>
        {rows.map(([role, cells], i) => (
          <m.div key={role} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.3, ease: EASE, delay: 0.08 + i * 0.06 }} className={`grid grid-cols-[1.1fr_repeat(4,1fr)] ${i === 1 ? 'bg-ultramarine-veil' : ''} ${i < rows.length - 1 ? `border-b ${HAIR}` : ''}`}>
            <span className="px-3 py-2 text-[12px] text-ink">{role}</span>{cells.map((on, c) => <span key={c} className={`px-1 py-2 text-center text-[12px] ${on ? 'text-ultramarine' : 'text-slate'}`}>{on ? '✓' : '—'}</span>)}
          </m.div>
        ))}
      </div>
      <div className={`mt-auto rounded border ${HAIR}`}>
        <div className={`px-4 pb-1 pt-2.5 ${MONO}`}>Audit log</div>
        {([['Ana Ruiz changed Editor → Admin', '2m'], ['SSO enforced for 42 members', '1h']] as [string, string][]).map(([t, at], i) => (
          <div key={t} className={`flex items-center gap-2.5 px-4 py-2 ${i === 0 ? `border-b ${HAIR}` : ''}`}><span className="h-1 w-1 shrink-0 rounded-full bg-copper" /><span className="flex-1 truncate text-[12px] text-ink">{t}</span><span className="font-mono text-[10px] text-slate">{at}</span></div>
        ))}
      </div>
    </div>
  );
}

// ── stage 6 · Analytics — hero metric, trend, funnel, KPIs ────────────────────────────────────────
const TREND = '0,44 13,40 26,43 39,31 52,34 65,24 78,27 91,15 104,19 117,9';
function AnalyticsView() {
  const funnel: [string, number][] = [['Visits', 100], ['Signups', 68], ['Active', 41], ['Paid', 23]];
  return (
    <div className="flex h-full flex-col p-4">
      <div className="flex items-end justify-between">
        <div><div className={MONO}>MRR</div><div className="mt-0.5 text-[30px] font-medium leading-none text-ink tabular-nums">$1.28M</div></div>
        <div className="font-mono text-[11px] text-slate">+4.2% MoM</div>
      </div>
      <div className="mt-2 h-[30%] min-h-[52px]">
        <svg viewBox="0 0 120 52" preserveAspectRatio="none" className="h-full w-full" aria-hidden="true">
          <polygon points={`0,52 ${TREND} 120,52`} fill="var(--ultramarine)" fillOpacity="0.08" />
          <m.polyline points={TREND} fill="none" stroke="var(--ultramarine)" strokeWidth={1.6} vectorEffect="non-scaling-stroke" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 0.9, ease: EASE }} />
        </svg>
      </div>
      <div className="mt-auto grid grid-cols-1 gap-3 sm:grid-cols-2">
        <div className="space-y-1.5">
          <div className={MONO}>Funnel · 30d</div>
          {funnel.map(([label, pct], i) => (
            <div key={label} className="flex items-center gap-2">
              <span className="w-12 shrink-0 text-[11px] text-slate">{label}</span>
              <span className="h-3 flex-1 overflow-hidden rounded-sm bg-mist"><m.span className={`block h-full ${i === funnel.length - 1 ? 'bg-copper' : 'bg-ultramarine'}`} initial={{ width: 0 }} animate={{ width: `${pct}%` }} transition={{ duration: 0.5, ease: EASE, delay: 0.1 + i * 0.08 }} /></span>
              <span className="w-7 shrink-0 text-right font-mono text-[10px] text-slate tabular-nums">{pct}%</span>
            </div>
          ))}
        </div>
        <div className="hidden grid-cols-2 gap-2 sm:grid">
          {([['NRR', '118%'], ['Churn', '1.3%'], ['ARPA', '$142'], ['LTV', '$5.9k']] as [string, string][]).map(([l, val]) => (
            <div key={l} className={`rounded border p-2 ${HAIR}`}><div className={MONO}>{l}</div><div className="mt-0.5 text-[15px] font-medium leading-none text-ink tabular-nums">{val}</div></div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ── context panels (right) — a live insight rail that re-skins per stage ──────────────────────────
function ContextPanel({ stage }: { stage: number }) {
  const feeds: [string, string][][] = [
    [['System', 'workspace ready'], ['Leo Diaz', 'joined the project'], ['You', 'created 6 tasks']],
    [['Assistant', 'read 3 sources'], ['Assistant', 'called create_flow'], ['Memory', '+ dispatch context']],
    [['M. Torres', 'moved a card'], ['J. Okafor', 'commented'], ['Sprint 14', '72% complete']],
    [['Build', 'preview compiled'], ['SEO', 'metadata generated'], ['Deploy', 'ready to publish']],
    [['Trigger', 'invoice.received'], ['Rule', 'amount > $5k'], ['Run', '3 executions ok']],
    [['SSO', 'enforced'], ['Audit', '2 events logged'], ['Roles', '5 seats in use']],
    [['Report', 'weekly digest'], ['Alert', 'churn < 1.5%'], ['Export', 'board-ready CSV']],
  ];
  const labels = ['Activity', 'AI memory', 'Activity', 'Publish', 'Executions', 'Security', 'Reports'];
  const feed = feeds[stage] ?? feeds[0]!;
  return (
    <div className="flex h-full flex-col">
      <PaneHead title={labels[stage] ?? 'Activity'} chip="live" />
      <div className="flex-1">
        {feed.map(([who, what], i) => (
          <m.div key={who + what} {...rise(i, 0.06)} className={`flex items-center gap-2.5 px-4 py-2.5 ${i < feed.length - 1 ? `border-b ${HAIR}` : ''}`}>
            <Avatar n={who} i={i} size={22} />
            <span className="min-w-0 flex-1 truncate text-[12px]"><span className="text-ink">{who}</span> <span className="text-slate">{what}</span></span>
          </m.div>
        ))}
      </div>
      <div className={`border-t p-4 ${HAIR}`}>
        <div className={MONO}>Uptime</div>
        <div className="mt-1.5 flex items-baseline gap-2"><span className="text-[20px] font-medium leading-none text-ink tabular-nums">99.98%</span><span className="font-mono text-[10px] text-copper">+0.02</span></div>
      </div>
    </div>
  );
}

// ── stages registry ───────────────────────────────────────────────────────────────────────────────
type Stage = { id: string; label: string; blurb: string; chip: string; View: () => ReactNode };
const STAGES: Stage[] = [
  { id: 'workspace', label: 'Workspace', blurb: 'One place your whole build lives — projects, tasks, and people.', chip: 'project · atlas', View: WorkspaceView },
  { id: 'ai', label: 'AI Assistant', blurb: 'It reasons over your data, drafts the work, and calls real tools.', chip: 'copilot', View: AiView },
  { id: 'apps', label: 'Applications', blurb: 'Boards, tasks, calendar, and timeline — the tool a team opens daily.', chip: 'app · today', View: AppsView },
  { id: 'web', label: 'Websites', blurb: 'Components, a live responsive preview, and one-click publish.', chip: 'site · sagnex.build', View: WebView },
  { id: 'automation', label: 'Automation', blurb: 'Triggers, branching rules, and executions — the manual steps removed.', chip: 'flow · live', View: AutoView },
  { id: 'enterprise', label: 'Enterprise', blurb: 'SSO, fine-grained roles, and an audit log on every action.', chip: 'access · sso', View: EnterpriseView },
  { id: 'analytics', label: 'Analytics', blurb: 'Revenue, growth, and funnels — the number the business runs on.', chip: 'revenue · live', View: AnalyticsView },
];
const N = STAGES.length;

// ── the OS window (persistent chrome; only panes morph) ───────────────────────────────────────────
function OSWindow({ stage, onSelect, tabId, panelId, tabRefs, onKeyDown }: {
  stage: number; onSelect: (i: number) => void; tabId: (i: number) => string; panelId: string;
  tabRefs: React.MutableRefObject<(HTMLButtonElement | null)[]>; onKeyDown: (e: React.KeyboardEvent) => void;
}) {
  const current = STAGES[stage]!;
  const View = current.View;
  return (
    <div
      className="os-glass relative flex h-full w-full flex-col overflow-hidden rounded-md border border-mist"
      style={{ boxShadow: '0 1px 2px #10131808, inset 0 1px 0 rgba(255,255,255,0.6)' }}
    >
      {/* title bar */}
      <div className={`flex items-center gap-3 border-b px-4 py-2.5 ${HAIR}`}>
        <span className="flex gap-1.5">{[0, 1, 2].map((i) => <span key={i} className="h-1.5 w-1.5 rounded-full bg-mist" />)}</span>
        <span className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.14em] text-ink"><span className="h-3 w-3 rounded-[3px] bg-ultramarine" />SGXMETA Builder</span>
        <span className={`ml-2 hidden rounded border px-2.5 py-1 font-mono text-[10px] text-slate sm:block ${HAIR}`}>{current.chip}</span>
        <span className="ml-auto flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.12em] text-slate"><span className="h-1.5 w-1.5 rounded-full bg-ultramarine" />online</span>
      </div>

      <div className="grid min-h-0 flex-1 grid-cols-[auto_minmax(0,1fr)] lg:grid-cols-[13rem_minmax(0,1fr)_15rem]">
        {/* nav rail — modules unlock left→right */}
        <div role="tablist" aria-label="Builder modules" aria-orientation="vertical" className={`flex flex-col gap-1 border-r p-2 lg:p-3 ${HAIR}`}>
          {STAGES.map((s, i) => {
            const on = i === stage;
            const unlocked = i <= stage;
            return (
              <button
                key={s.id} ref={(el) => { tabRefs.current[i] = el; }} type="button" role="tab" id={tabId(i)}
                aria-selected={on} aria-controls={panelId} tabIndex={on ? 0 : -1}
                onClick={() => onSelect(i)} onKeyDown={onKeyDown}
                className={`group relative flex items-center gap-2.5 rounded px-2 py-2 text-left transition-colors duration-150 ease-manifest focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus ${on ? 'bg-ultramarine-veil' : 'hover:bg-[color-mix(in_srgb,var(--ink)_4%,transparent)]'}`}
              >
                <span className={`grid h-6 w-6 shrink-0 place-items-center rounded ${on ? 'text-ultramarine' : unlocked ? 'text-ink' : 'text-slate'}`}><span className="h-4 w-4">{GLYPH[s.id]}</span></span>
                <span className="hidden min-w-0 flex-1 lg:block">
                  <span className={`block truncate text-[12px] ${on ? 'text-ink' : unlocked ? 'text-ink' : 'text-slate'}`}>{s.label}</span>
                </span>
                <span aria-hidden="true" className={`hidden h-1.5 w-1.5 shrink-0 rounded-full lg:block ${on ? 'bg-ultramarine' : unlocked ? 'bg-copper' : 'bg-mist'}`} />
                {on ? <m.span layoutId="os-nav-active" className="absolute inset-y-1 left-0 w-[2px] rounded-full bg-ultramarine" transition={{ duration: 0.3, ease: EASE }} /> : null}
              </button>
            );
          })}
        </div>

        {/* center workspace — morphs */}
        <div id={panelId} role="tabpanel" aria-labelledby={tabId(stage)} className="relative min-h-0 min-w-0 overflow-hidden">
          <AnimatePresence mode="wait">
            <m.div key={current.id} initial={{ opacity: 0, y: 10, scale: 0.99 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: -10, scale: 0.99 }} transition={{ duration: 0.34, ease: EASE }} className="h-full w-full">
              <View />
            </m.div>
          </AnimatePresence>
        </div>

        {/* context rail — morphs (desktop only) */}
        <aside className={`hidden min-h-0 border-l lg:block ${HAIR}`} aria-hidden="true">
          <AnimatePresence mode="wait">
            <m.div key={current.id} initial={{ opacity: 0, x: 10 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -10 }} transition={{ duration: 0.34, ease: EASE }} className="h-full">
              <ContextPanel stage={stage} />
            </m.div>
          </AnimatePresence>
        </aside>
      </div>

      {/* activity timeline — persistent; fills with continuous progress (--os-p) */}
      <div className={`flex items-center gap-3 border-t px-4 py-2.5 ${HAIR}`} aria-hidden="true">
        <span className={MONO}>Timeline</span>
        <span className="relative h-[3px] flex-1 overflow-hidden rounded-full bg-mist">
          <span className="absolute inset-y-0 left-0 bg-ultramarine" style={{ width: 'calc(var(--os-p, 0) * 100%)' }} />
        </span>
        <span className="hidden shrink-0 items-center gap-1.5 font-mono text-[10px] text-slate sm:flex"><span className="h-1.5 w-1.5 rounded-full bg-copper" />{stage + 1} / {N} capabilities</span>
      </div>
    </div>
  );
}

// ── section ───────────────────────────────────────────────────────────────────────────────────────
export function BuilderOS() {
  const [stage, setStage] = useState(0);
  const [pinned, setPinned] = useState(false);
  const uid = useId();
  const driverRef = useRef<HTMLDivElement>(null);
  const stickyRef = useRef<HTMLDivElement>(null); // carries --os-p / --mx / --my
  const stripRef = useRef<HTMLDivElement>(null);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const lastIdx = useRef(0);
  const touchX = useRef<number | null>(null);

  const tabId = (i: number) => `${uid}-tab-${i}`;
  const panelId = `${uid}-panel`;

  useEffect(() => {
    const wide = window.matchMedia('(min-width: 1024px)');
    const rm = window.matchMedia('(prefers-reduced-motion: reduce)');
    const decide = () => setPinned(wide.matches && !rm.matches);
    decide();
    wide.addEventListener('change', decide);
    rm.addEventListener('change', decide);
    return () => { wide.removeEventListener('change', decide); rm.removeEventListener('change', decide); };
  }, []);

  // pinned scroll → discrete stage (state) + continuous progress (CSS var, no re-render)
  useEffect(() => {
    if (!pinned) return;
    let raf = 0;
    const read = () => {
      raf = 0;
      const el = driverRef.current;
      const sticky = stickyRef.current;
      if (!el) return;
      const total = el.offsetHeight - window.innerHeight;
      const scrolled = Math.min(Math.max(-el.getBoundingClientRect().top, 0), Math.max(total, 1));
      const p = scrolled / Math.max(total, 1);
      if (sticky) sticky.style.setProperty('--os-p', String(p));
      const idx = Math.min(N - 1, Math.floor(p * N));
      if (idx !== lastIdx.current) { lastIdx.current = idx; setStage(idx); }
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(read); };
    read();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => { window.removeEventListener('scroll', onScroll); window.removeEventListener('resize', onScroll); if (raf) cancelAnimationFrame(raf); };
  }, [pinned]);

  // light mouse parallax (pinned only) — CSS vars, rAF-throttled
  useEffect(() => {
    if (!pinned) return;
    const sticky = stickyRef.current;
    if (!sticky) return;
    let raf = 0, mx = 0, my = 0;
    const apply = () => { raf = 0; sticky.style.setProperty('--mx', mx.toFixed(3)); sticky.style.setProperty('--my', my.toFixed(3)); };
    const onMove = (e: PointerEvent) => {
      mx = (e.clientX / window.innerWidth - 0.5) * 2;
      my = (e.clientY / window.innerHeight - 0.5) * 2;
      if (!raf) raf = requestAnimationFrame(apply);
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    return () => { window.removeEventListener('pointermove', onMove); if (raf) cancelAnimationFrame(raf); };
  }, [pinned]);

  // keep active module centred in the mobile strip
  useEffect(() => {
    if (pinned) return;
    const strip = stripRef.current, tab = tabRefs.current[stage];
    if (!strip || !tab) return;
    strip.scrollTo({ left: tab.offsetLeft - strip.clientWidth / 2 + tab.clientWidth / 2, behavior: 'smooth' });
  }, [stage, pinned]);

  const select = (i: number, focus = false) => {
    const idx = (i + N) % N;
    if (pinned && driverRef.current) {
      const el = driverRef.current;
      const total = el.offsetHeight - window.innerHeight;
      window.scrollTo({ top: el.offsetTop + ((idx + 0.5) / N) * total, behavior: 'smooth' });
    } else {
      setStage(idx);
      if (focus) tabRefs.current[idx]?.focus();
    }
  };
  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowDown' || e.key === 'ArrowRight') { e.preventDefault(); select(stage + 1, true); }
    else if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') { e.preventDefault(); select(stage - 1, true); }
    else if (e.key === 'Home') { e.preventDefault(); select(0, true); }
    else if (e.key === 'End') { e.preventDefault(); select(N - 1, true); }
  };

  const current = STAGES[stage]!;

  // shared depth background (mesh + grid + noise + radial), parallaxed via CSS vars
  const Depth = (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      <div className="absolute inset-0 os-grid" style={v({ transform: 'translate3d(calc(var(--mx,0)*-6px), calc(var(--my,0)*-6px), 0)' })} />
      <div className="absolute inset-0 os-mesh" style={v({ transform: 'translate3d(calc(var(--mx,0)*10px), calc(var(--my,0)*10px), 0)' })} />
      <div className="absolute inset-0 os-noise" />
    </div>
  );

  const stageCopy = (
    <div className="flex flex-col justify-center">
      <p className={`flex items-center gap-3 ${MONO}`}><span aria-hidden="true" className="h-px w-4 bg-copper" />The Builder OS</p>
      <AnimatePresence mode="wait">
        <m.div key={current.id} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.3, ease: EASE }}>
          <h3 className="mt-5 font-display text-[clamp(1.6rem,1.2rem+1.4vw,2.25rem)] leading-[1.02] text-ink">{current.label}</h3>
          <p className="mt-3 max-w-[34ch] text-[15px] leading-relaxed text-slate">{current.blurb}</p>
        </m.div>
      </AnimatePresence>
      <div className="mt-6 flex items-center gap-2">
        {STAGES.map((s, i) => (
          <button key={s.id} type="button" aria-label={`Go to ${s.label}`} onClick={() => select(i)} className="group -m-1 p-1 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus">
            <span className={`block h-1 rounded-full transition-all duration-300 ease-manifest ${i === stage ? 'w-7 bg-ultramarine' : i < stage ? 'w-3 bg-copper' : 'w-3 bg-mist group-hover:bg-slate'}`} />
          </button>
        ))}
      </div>
    </div>
  );

  const osArea = (
    <div
      onTouchStart={(e) => { touchX.current = e.touches[0]?.clientX ?? null; }}
      onTouchEnd={(e) => { if (touchX.current == null) return; const dx = (e.changedTouches[0]?.clientX ?? 0) - touchX.current; if (Math.abs(dx) > 44) select(stage + (dx < 0 ? 1 : -1)); touchX.current = null; }}
      className="relative h-full min-h-0 min-w-0"
      style={v({ transform: 'translate3d(calc(var(--mx,0)*4px), calc(var(--my,0)*4px), 0)' })}
    >
      <OSWindow stage={stage} onSelect={select} tabId={tabId} panelId={panelId} tabRefs={tabRefs} onKeyDown={onKeyDown} />
    </div>
  );

  return (
    <MotionProvider>
      <MotionConfig reducedMotion="user">
        {pinned ? (
          <div ref={driverRef} className="relative" style={v({ height: `${N * STEP_VH}vh` })}>
            <div ref={stickyRef} className="sticky top-0 h-[100svh] overflow-hidden">
              {Depth}
              <div className="mx-auto flex h-full w-full max-w-wide items-stretch px-4 md:px-6">
                <div className="grid h-full w-full gap-8 py-16 lg:grid-cols-[17rem_minmax(0,1fr)] lg:items-center lg:gap-12">
                  {stageCopy}
                  <div className="h-[clamp(500px,78svh,660px)] w-full min-h-0">{osArea}</div>
                </div>
              </div>
            </div>
          </div>
        ) : (
          <div className="relative mx-auto mt-12 w-full max-w-wide px-4 pb-24 md:px-6 md:pb-40">
            {/* module strip (mobile/tablet) */}
            <div ref={stripRef} role="tablist" aria-label="Builder modules" className={`flex gap-x-6 overflow-x-auto border-b pb-px [scrollbar-width:none] ${HAIR}`}>
              {STAGES.map((s, i) => {
                const on = i === stage;
                return (
                  <button key={s.id} ref={(el) => { tabRefs.current[i] = el; }} type="button" role="tab" id={tabId(i)} aria-selected={on} aria-controls={panelId} tabIndex={on ? 0 : -1} onClick={() => select(i)} onKeyDown={onKeyDown}
                    className="group relative shrink-0 pb-3 pt-1 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus">
                    <span className="flex items-baseline gap-2">
                      <span className={`font-mono text-[10px] tracking-[0.14em] ${on ? 'text-copper' : 'text-slate'}`}>{String(i + 1).padStart(2, '0')}</span>
                      <span className={`whitespace-nowrap text-[14px] ${on ? 'text-ink' : 'text-slate group-hover:text-ink'}`}>{s.label}</span>
                    </span>
                    {on ? <m.span layoutId="os-strip-active" className="absolute inset-x-0 -bottom-px h-[1.5px] bg-copper" transition={{ duration: 0.3, ease: EASE }} /> : null}
                  </button>
                );
              })}
            </div>
            <div className="mt-6">
              <p className="max-w-[46ch] text-[15px] leading-relaxed text-slate">{current.blurb}</p>
              <div className="mt-5 h-[clamp(440px,72svh,600px)]">{osArea}</div>
            </div>
          </div>
        )}
      </MotionConfig>
    </MotionProvider>
  );
}
