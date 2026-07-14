'use client';
import { useEffect, useRef, type ReactNode } from 'react';

// ScrollProgress — sets a `--progress` CSS var (0→1) on its root as the element travels through the
// viewport. This is the useScroll + useTransform effect (scroll-linked, never a pin/hijack) done
// with a rAF-throttled listener instead of a 40KB dependency; CSS reads --progress to draw the
// §05 rail (scaleX) and flip nodes. Reduced-motion (or no JS) → the section reads fully/statically:
// reduced-motion pins --progress to 1; without JS the CSS default (0) leaves the legible mist rail.
export function ScrollProgress({ className = '', children }: { className?: string; children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      el.style.setProperty('--progress', '1');
      return;
    }
    let raf = 0;
    const update = () => {
      raf = 0;
      const r = el.getBoundingClientRect();
      const vh = window.innerHeight || 1;
      // 0 as the top reaches the viewport bottom → 1 as the bottom clears the top.
      const p = (vh - r.top) / (vh + r.height);
      el.style.setProperty('--progress', Math.min(1, Math.max(0, p)).toFixed(4));
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
