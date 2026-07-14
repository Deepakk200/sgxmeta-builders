'use client';
import { useActiveId } from '@/hooks/use-active-id';

// THE INDEX SPINE (Design Constitution) — the one memorable device. A fixed left rail (≥1280px)
// whose six mono marks fill in as the reader scrolls. The scroll tracking is the shared
// useActiveId hook (also used by /faq + the legal TOC). Hidden below xl, hidden for print, no
// motion under prefers-reduced-motion. Marks 01–06 map to the six content sections in order.
const MARKS = [
  { id: 'program', mark: '01' },
  { id: 'who', mark: '02' },
  { id: 'build', mark: '03' },
  { id: 'journey', mark: '04' },
  { id: 'showcase', mark: '05' },
  { id: 'apply', mark: '06' },
] as const;
const MARK_IDS = MARKS.map((m) => m.id);

export function IndexSpine() {
  const active = useActiveId(MARK_IDS);

  return (
    <nav
      aria-label="Section index"
      className="fixed left-8 top-1/2 z-sticky hidden -translate-y-1/2 xl:block print:hidden"
    >
      <ol className="relative flex flex-col gap-7 pl-4">
        <span aria-hidden="true" className="absolute bottom-1 left-0 top-1 w-px bg-mist" />
        {MARKS.map(({ id, mark }) => {
          const on = active === id;
          return (
            <li key={id}>
              <a
                href={`#${id}`}
                aria-current={on ? 'true' : undefined}
                className="group flex items-center gap-2 font-mono text-[11px] tracking-[0.14em] outline-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus"
              >
                <span
                  aria-hidden="true"
                  className={`h-px bg-copper transition-all duration-200 ease-manifest motion-reduce:transition-none ${on ? 'w-3' : 'w-0'}`}
                />
                <span className={on ? 'text-ink' : 'text-slate group-hover:text-ink'}>{mark}</span>
              </a>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
