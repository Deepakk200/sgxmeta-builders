'use client';
import { useActiveId } from '@/hooks/use-active-id';

// /faq left index — mono category names; the in-view category turns --ink and gains a --copper tick
// (the same useActiveId hook the spine uses). Sticky vertical ≥lg; a horizontal, scrollable chip row
// below. Ids match the category <section>s on the page.
const CATS = [
  { id: 'eligibility', name: 'Eligibility' },
  { id: 'application', name: 'Application' },
  { id: 'build', name: 'Build' },
  { id: 'after', name: 'After launch' },
];
const IDS = CATS.map((c) => c.id);

export function FaqIndex() {
  const active = useActiveId(IDS, '-20% 0px -70% 0px');
  return (
    <nav aria-label="FAQ categories" className="lg:col-span-4">
      <ul className="no-scrollbar -mx-6 flex gap-x-6 overflow-x-auto px-6 lg:sticky lg:top-24 lg:mx-0 lg:flex-col lg:gap-y-3 lg:overflow-visible lg:px-0">
        {CATS.map((c) => {
          const on = active === c.id;
          return (
            <li key={c.id} className="shrink-0">
              <a
                href={`#${c.id}`}
                aria-current={on ? 'true' : undefined}
                className="flex items-center gap-2 whitespace-nowrap py-2 font-mono text-[11px] uppercase tracking-[0.14em] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus"
              >
                <span
                  aria-hidden="true"
                  className={`h-px bg-copper transition-all duration-200 ease-manifest motion-reduce:transition-none ${on ? 'w-3' : 'w-0'}`}
                />
                <span className={on ? 'text-ink' : 'text-slate'}>{c.name}</span>
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
