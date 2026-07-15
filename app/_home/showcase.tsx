'use client';
import type { ReactNode } from 'react';
import Link from 'next/link';
import { APPLY_PATH } from '@/config/routes';
import { Container } from '@/components/layout/container';
import { Display } from '@/components/typography/display';
import { Eyebrow } from '@/components/typography/eyebrow';
import { RevealGroup } from '@/components/motion/reveal';
import { useActiveId } from '@/hooks/use-active-id';

// §06 — THE HANDOVER. The counterweight to §04 Builder OS. Builder OS is the MACHINE — interactive,
// cool, a flex of mechanism. This section is the opposite emotional job: the finished thing placed in
// the visitor's hands. A quiet, reverent inventory of what they OWN at the end — product, code, docs,
// keys, and continuing support. Read, not operated: no tabs, no panels, no click-through. Every item
// is an honest deliverable, so it carries ZERO data — no numbers anywhere. LIGHT and warm on --paper;
// the homepage's single inverted section now lives in §04 Builder OS. Motion is CSS-only ("placing"):
// each item settles once on view and a copper hairline draws under its name; item I's live dot pulses
// once; item IV's seal turns a quarter on hover. Nothing loops. Reduced-motion renders it all settled.

const NUMERALS = ['I', 'II', 'III', 'IV', 'V'] as const;

// ── artifacts — one honest object each, drawn in DOM/SVG. No dashboards, no metrics, no digits. ──────
const FRAME =
  'rounded border border-mist bg-paper-raised transition-[transform,border-color] duration-150 ease-manifest hover:-translate-y-0.5 hover:[border-color:color-mix(in_srgb,var(--ink)_20%,transparent)]';
const MONO = 'font-mono text-[11px] uppercase tracking-[0.14em]';

// I · The live product — one address bar over a faint page silhouette.
function AddressBarArtifact() {
  return (
    <div className={`relative overflow-hidden ${FRAME} p-4`}>
      {/* faint page silhouette — a hint of a page, never a working surface */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-4 bottom-0 top-16 opacity-40">
        <span className="block h-3 w-1/3 rounded-sm bg-mist" />
        <span className="mt-4 block h-16 w-full rounded bg-mist/60" />
        <span className="mt-3 block h-16 w-full rounded bg-mist/50" />
      </div>
      <div className="relative flex items-center gap-2 rounded border border-mist bg-paper px-3 py-2">
        <span aria-hidden="true" className="flex gap-1.5">
          {NUMERALS.slice(0, 3).map((k) => (
            <span key={k} className="h-2 w-2 rounded-full bg-mist" />
          ))}
        </span>
        <span className="ml-1 flex-1 truncate rounded-sm bg-paper-raised px-3 py-1 font-mono text-[13px] text-ink">
          yourproduct.com
        </span>
        <span className="flex items-center gap-1.5">
          <span aria-hidden="true" className="handover-live inline-block h-2 w-2 rounded-full bg-ultramarine" />
          <span className={`${MONO} text-slate`}>live</span>
        </span>
      </div>
    </div>
  );
}

// II · The source code — a repository header line + faint file tree.
function RepoLineArtifact() {
  return (
    <div className={`${FRAME} p-4`}>
      <div className="flex flex-wrap items-center gap-3">
        <span className="font-mono text-[14px] text-ink">sagnex/your-product</span>
        <span className={`rounded-sm border border-mist px-2 py-0.5 ${MONO} text-slate`}>main</span>
        <span
          className={`rounded-sm px-2 py-0.5 ${MONO} text-ultramarine`}
          style={{ backgroundColor: 'var(--ultramarine-veil)' }}
        >
          Owned by you
        </span>
      </div>
      <div aria-hidden="true" className="mt-4 space-y-2 opacity-70">
        {['folder', 'folder', 'file'].map((kind, i) => (
          <span key={i} className="flex items-center gap-2.5" style={{ paddingLeft: kind === 'file' ? 16 : 0 }}>
            <span className={`h-3 w-4 rounded-[2px] ${kind === 'file' ? 'bg-mist/60' : 'bg-mist'}`} />
            <span className="h-2 rounded-sm bg-mist" style={{ width: kind === 'file' ? '38%' : '52%' }} />
          </span>
        ))}
      </div>
    </div>
  );
}

// III · The documentation — a doc page silhouette with real section labels.
function DocSilhouetteArtifact() {
  return (
    <div className={`${FRAME} overflow-hidden`}>
      <div className="flex items-center gap-2 border-b border-mist px-4 py-2.5">
        <span className={`rounded-sm border border-mist px-2 py-0.5 ${MONO} text-slate`}>README</span>
      </div>
      <div className="p-5">
        <div className="font-display text-[24px] leading-tight text-ink">How it works</div>
        <div className="mt-5 space-y-4" aria-hidden="true">
          {['Setup', 'Architecture', 'Handover'].map((label) => (
            <div key={label}>
              <span className={`${MONO} text-slate`}>{label}</span>
              <span className="mt-2 block h-1.5 w-full rounded-sm bg-mist" />
              <span className="mt-1.5 block h-1.5 w-[82%] rounded-sm bg-mist/70" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// IV · The keys — three credential rows transferred into your name; the seal turns a quarter on hover.
function Seal() {
  return (
    <span className="group inline-flex text-copper">
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth={1.4}
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
        className="h-5 w-5 transition-transform duration-150 ease-manifest group-hover:rotate-90 motion-reduce:transition-none motion-reduce:group-hover:rotate-0"
      >
        <circle cx="8" cy="12" r="3.2" />
        <path d="M11 12h9M17 12v3.2M20 12v2.4" />
      </svg>
    </span>
  );
}
function KeysArtifact() {
  return (
    <div className={`${FRAME} divide-y divide-mist`}>
      {['Hosting', 'Domain', 'Analytics'].map((label) => (
        <div key={label} className="flex items-center gap-3 px-4 py-3.5">
          <Seal />
          <span className={`flex-1 ${MONO} text-ink`}>{label}</span>
          <span className="font-mono text-[12px] text-slate">in your name</span>
        </div>
      ))}
    </div>
  );
}

// V · The team, still there — a rail that extends PAST launch and refuses to stop.
function ContinuingLineArtifact() {
  return (
    <div className={`${FRAME} p-6`}>
      <div className="relative flex items-center">
        {/* the rail: solid to launch, then softening into --paper past it */}
        <span aria-hidden="true" className="h-px flex-1 bg-mist" />
        <span aria-hidden="true" className="relative z-10 mx-3 flex flex-col items-center">
          <span className="h-2.5 w-2.5 rounded-full border border-mist bg-paper-raised" />
        </span>
        <span
          aria-hidden="true"
          className="h-px flex-1"
          style={{ background: 'linear-gradient(to right, var(--mist), transparent)' }}
        />
        <span aria-hidden="true" className="relative z-10 -ml-1 h-2.5 w-2.5 rounded-full bg-ultramarine" />
      </div>
      <div className="mt-3 flex items-center">
        <span className={`flex-1 ${MONO} text-slate`}>Launch</span>
        <span className={`${MONO} text-ultramarine`}>Ongoing</span>
      </div>
    </div>
  );
}

type Item = { id: string; name: string; copy: string; sr: string; Artifact: () => ReactNode };
const ITEMS: Item[] = [
  {
    id: 'handover-live',
    name: 'The live product',
    copy: 'It exists on the internet, at your address, from day one.',
    sr: 'Your product, live at your own web address.',
    Artifact: AddressBarArtifact,
  },
  {
    id: 'handover-code',
    name: 'The source code',
    copy: 'Every line, in a repository that is yours. No black box, no dependency on us.',
    sr: 'The complete source code, in a repository owned by you.',
    Artifact: RepoLineArtifact,
  },
  {
    id: 'handover-docs',
    name: 'The documentation',
    copy: 'Written down, so the next person never has to guess how it works.',
    sr: 'Documentation covering setup, architecture, and handover.',
    Artifact: DocSilhouetteArtifact,
  },
  {
    id: 'handover-keys',
    name: 'The keys',
    copy: 'Hosting, domain, and every account — transferred into your name. Not rented. Yours.',
    sr: 'Hosting, domain, and every account transferred into your name.',
    Artifact: KeysArtifact,
  },
  {
    id: 'handover-team',
    name: 'The team, still there',
    copy: 'Handover is not goodbye. Support continues after launch — the last stage of the program, not an afterthought.',
    sr: 'Ongoing support that continues past launch.',
    Artifact: ContinuingLineArtifact,
  },
];
const IDS = ITEMS.map((it) => it.id);

function HandoverItem({ numeral, item }: { numeral: string; item: Item }) {
  const { name, copy, sr, Artifact } = item;
  return (
    <li id={item.id} className="border-t border-mist pt-14 first:border-t-0 first:pt-0 md:pt-16">
      <RevealGroup>
        <div className="reveal-item min-h-[300px] md:min-h-[340px]">
          <span className="sr-only">{sr}</span>
          <div className="flex items-baseline gap-4">
            <span aria-hidden="true" className={`${MONO} text-copper`}>{numeral}</span>
            <h3 className="text-[20px] font-medium leading-tight tracking-[-0.01em] text-ink">{name}</h3>
          </div>
          <span aria-hidden="true" className="handover-rule mt-3 block h-px w-16 bg-copper" />
          <p className="mt-4 max-w-[52ch] text-[15px] leading-relaxed text-slate">{copy}</p>
          <div aria-hidden="true" className="mt-8">
            <Artifact />
          </div>
        </div>
      </RevealGroup>
    </li>
  );
}

export function Handover() {
  const active = useActiveId(IDS);
  return (
    <section id="showcase" aria-labelledby="handover-title" className="bg-paper py-24 md:py-40">
      <Container width="shell">
        <div className="grid gap-x-8 gap-y-14 lg:grid-cols-12">
          {/* LEFT — the sticky statement + running index. */}
          <div className="lg:col-span-5 lg:sticky lg:top-32 lg:self-start">
            <Eyebrow>The handover</Eyebrow>
            <Display as="h2" size={3} id="handover-title" className="mt-6">
              Yours to keep.
            </Display>
            <p className="mt-5 max-w-[46ch] text-[17px] leading-[1.65] text-slate">
              Builder OS is how we build. This is what you walk away with. Every build is handed over in
              full, and all of it belongs to you.
            </p>

            <ol aria-hidden="true" className="mt-10 flex gap-5 lg:mt-12 lg:flex-col lg:gap-3">
              {ITEMS.map((it, i) => {
                const on = active === it.id;
                return (
                  <li key={it.id} className={`flex items-center gap-2 ${MONO}`}>
                    <span
                      className={`h-px w-3 bg-copper transition-opacity duration-200 ease-manifest ${on ? 'opacity-100' : 'opacity-0'}`}
                    />
                    <span className={on ? 'text-ink' : 'text-slate'}>{NUMERALS[i]}</span>
                  </li>
                );
              })}
            </ol>
          </div>

          {/* RIGHT — the scrolling manifest. */}
          <ol className="lg:col-span-6 lg:col-start-7">
            {ITEMS.map((it, i) => (
              <HandoverItem key={it.id} numeral={NUMERALS[i]!} item={it} />
            ))}
          </ol>
        </div>

        {/* OUT — hand into the application on a feeling of ownership. */}
        <div className="mt-24 border-t border-mist pt-12 md:mt-28">
          <p className="max-w-[30ch] font-display text-[28px] leading-[1.1] text-ink">
            Everything here is yours to keep. The only thing we need is the idea.
          </p>
          <Link
            href={APPLY_PATH}
            className="group mt-6 inline-flex items-center gap-2 text-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus"
          >
            <span className="relative pb-px after:absolute after:inset-x-0 after:-bottom-px after:h-px after:origin-left after:scale-x-0 after:bg-copper after:transition-transform after:duration-[180ms] after:ease-manifest group-hover:after:scale-x-100">
              Apply to build
            </span>
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth={1.5}
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
              className="h-[18px] w-[18px] transition-transform duration-150 ease-manifest group-hover:translate-x-1"
            >
              <path d="M5 12h14M13 6l6 6-6 6" />
            </svg>
          </Link>
        </div>
      </Container>
    </section>
  );
}
