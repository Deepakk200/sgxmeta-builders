'use client';
import { useEffect, useState, type ReactNode } from 'react';

// Shared disclosure accordion (extracted from the homepage FAQ, Prompt 10). Height animates via CSS
// grid-template-rows 0fr→1fr — no JS measurement; the only JS is open state. Items separated by 1px
// mist rules (no cards/chevrons); the trigger's "+" rotates to "×". Multiple may be open; `defaultOpen`
// opens ids on load. Deep-linking: on mount, if location.hash matches an item id it opens, scrolls
// (scroll-margin-top), and flashes --ultramarine-veil once (styles/home.css .faq-flash).
export type AccordionItem = { id: string; q: string; a: ReactNode };

export function Accordion({ items, defaultOpen = [] }: { items: AccordionItem[]; defaultOpen?: string[] }) {
  const [open, setOpen] = useState<ReadonlySet<string>>(() => new Set(defaultOpen));
  const [flash, setFlash] = useState<string | null>(null);

  useEffect(() => {
    const hash = decodeURIComponent(window.location.hash.replace('#', ''));
    if (!hash || !items.some((it) => it.id === hash)) return;
    setOpen((prev) => new Set(prev).add(hash));
    setFlash(hash);
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    document.getElementById(hash)?.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
    const t = window.setTimeout(() => setFlash(null), 1300);
    return () => clearTimeout(t);
  }, [items]);

  const toggle = (id: string) =>
    setOpen((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });

  return (
    <ul>
      {items.map((it) => {
        const isOpen = open.has(it.id);
        return (
          <li
            key={it.id}
            id={it.id}
            className={`scroll-mt-24 border-t border-mist last:border-b ${flash === it.id ? 'faq-flash' : ''}`}
          >
            <h3>
              <button
                type="button"
                id={`${it.id}-trigger`}
                aria-expanded={isOpen}
                aria-controls={`${it.id}-panel`}
                onClick={() => toggle(it.id)}
                className="flex w-full items-center justify-between gap-4 py-5 text-left text-[20px] text-ink transition-colors duration-150 hover:text-ultramarine focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus"
              >
                <span>{it.q}</span>
                <span
                  aria-hidden="true"
                  className={`shrink-0 text-[16px] text-slate transition-transform duration-150 ease-manifest motion-reduce:transition-none ${isOpen ? 'rotate-45' : ''}`}
                >
                  +
                </span>
              </button>
            </h3>
            <div
              id={`${it.id}-panel`}
              role="region"
              aria-labelledby={`${it.id}-trigger`}
              className="grid transition-[grid-template-rows] duration-150 ease-manifest motion-reduce:transition-none"
              style={{ gridTemplateRows: isOpen ? '1fr' : '0fr' }}
            >
              <div className="overflow-hidden">
                <div className="max-w-[62ch] pb-8 pt-5 text-[17px] text-slate">{it.a}</div>
              </div>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
