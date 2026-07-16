import type { ReactNode } from 'react';
import { EligibilityBand } from './hero';

// Statistics row — the first LIGHT band under the dark hero (reference: white bg, crimson icons,
// dotted dividers). Server Component, no motion. Crimson (the rebrand accent) is used only for the
// stat icons here; the rest stays on the light Manifest tokens (paper / ink / slate / mist).
const gp = {
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.5,
  strokeLinecap: 'round' as const,
  strokeLinejoin: 'round' as const,
};

const STATS: { icon: ReactNode; value: string; label: string }[] = [
  {
    value: '50+',
    label: 'Projects Delivered',
    icon: (
      <svg viewBox="0 0 24 24" width="24" height="24" {...gp}>
        <path d="M12 3 4 7v10l8 4 8-4V7l-8-4Z" />
        <path d="M4 7l8 4 8-4M12 11v10" />
      </svg>
    ),
  },
  {
    value: '30+',
    label: 'Happy Clients',
    icon: (
      <svg viewBox="0 0 24 24" width="24" height="24" {...gp}>
        <circle cx="12" cy="12" r="9" />
        <path d="M9 10h.01M15 10h.01M8.5 14a4.5 4.5 0 0 0 7 0" />
      </svg>
    ),
  },
  {
    value: '15+',
    label: 'Tech Experts',
    icon: (
      <svg viewBox="0 0 24 24" width="24" height="24" {...gp}>
        <path d="M12 3l7 3v5c0 4.5-3 7.6-7 9-4-1.4-7-4.5-7-9V6l7-3z" />
        <path d="M9.5 11.5 11 13.5 15 9.5" />
      </svg>
    ),
  },
  {
    value: '24/7',
    label: 'Support Availability',
    icon: (
      <svg viewBox="0 0 24 24" width="24" height="24" {...gp}>
        <path d="M5 12a7 7 0 0 1 14 0" />
        <rect x="3.5" y="12" width="3.5" height="6" rx="1.4" />
        <rect x="17" y="12" width="3.5" height="6" rx="1.4" />
        <path d="M19 18a3 3 0 0 1-3 3h-2" />
      </svg>
    ),
  },
];

export function StatsSection() {
  return (
    <section aria-label="Sagenex Builder Program by the numbers" className="relative bg-paper [display:flow-root]">
      {/* "Who Can Apply?" straddles the seam 50/50 (per reference): pulled up ~half its own height so
          its top half sits on the dark hero and its bottom half on the white stats below. .hero-dark
          supplies the crimson tokens only; the wrapper paints no background, so the white shows beside
          the band's lower half. */}
      <div
        className="hero-dark relative z-[3] mx-auto w-full max-w-[1440px] px-[clamp(1rem,3vw,2rem)]"
        style={{ background: 'transparent' }}
      >
        {/* pull ≈ half the band's height at each layout: the band is tall when its items stack
            (mobile 2-col, sm 3-col), compact in the lg row layout */}
        <div className="-mt-48 sm:-mt-36 lg:-mt-[clamp(3.5rem,4.5vw,4.5rem)]">
          <EligibilityBand />
        </div>
      </div>
      <div className="mx-auto w-full max-w-[1440px] px-[clamp(1rem,3vw,2rem)] pb-[clamp(2.5rem,4.5vw,4rem)] pt-[clamp(1.5rem,3.5vh,3rem)]">
        <div className="grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-4">
          {STATS.map((s, i) => (
            <div
              key={s.label}
              className={`flex items-center gap-4 ${
                i > 0 ? 'sm:border-l sm:border-dashed sm:border-mist sm:pl-6 lg:pl-8' : ''
              }`}
            >
              <span className="grid h-14 w-14 shrink-0 place-items-center rounded-full bg-[rgba(225,29,58,0.07)] text-[#e11d3a]">
                {s.icon}
              </span>
              <span className="min-w-0">
                <span className="block text-[clamp(1.6rem,1.2rem+1.1vw,2.05rem)] font-bold leading-none tracking-[-0.02em] text-ink tabular-nums">
                  {s.value}
                </span>
                <span className="mt-1.5 block text-[clamp(0.8rem,0.75rem+0.2vw,0.9rem)] text-slate">{s.label}</span>
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
