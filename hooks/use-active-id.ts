'use client';
import { useEffect, useState } from 'react';

// The shared "which section is in view" IntersectionObserver, lifted out of the index spine so the
// spine, the /faq category index, and the legal-page table of contents all use ONE implementation.
// Pass a STABLE `ids` array (a module constant or useMemo) — a new array each render re-subscribes.
export function useActiveId(ids: readonly string[], rootMargin = '-45% 0px -45% 0px'): string | null {
  const [active, setActive] = useState<string | null>(null);

  useEffect(() => {
    const els = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);
    if (els.length === 0) return;

    const obs = new IntersectionObserver(
      (entries) => {
        const [first] = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (first) setActive(first.target.id);
      },
      { rootMargin, threshold: 0 },
    );

    els.forEach((el) => obs.observe(el));
    return () => obs.disconnect();
  }, [ids, rootMargin]);

  return active;
}
