'use client';
import { useEffect, useRef, useState, type ReactNode } from 'react';

// RevealGroup — plays a ONE-TIME entrance when scrolled into view (IntersectionObserver). CSS does
// the animation (styles/home.css): direct/descendant `.reveal-item` children start hidden and
// transition in, staggered by their `--i` (60ms). JS only *arms* the hidden state on mount, so
// without JS (or for crawlers) everything is fully visible; below-the-fold there's no first-paint
// flash. Reduced-motion shows the final state. This is the site's reveal-on-view primitive.
export function RevealGroup({ className = '', children }: { className?: string; children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const [state, setState] = useState<'idle' | 'armed' | 'in'>('idle');

  useEffect(() => {
    setState('armed');
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setState('in');
          obs.disconnect();
        }
      },
      { rootMargin: '-10% 0px -10% 0px' },
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  const cls = state === 'idle' ? '' : state === 'armed' ? 'reveal-armed' : 'reveal-armed reveal-in';
  return (
    <div ref={ref} className={`${cls} ${className}`}>
      {children}
    </div>
  );
}
