'use client';
import { useEffect, useRef, useState } from 'react';
import { Input } from '@/components/ui/form';

// §07's single life sign — the text input's value types in over ~900ms when the panel scrolls into
// view. SSR / no-JS / reduced-motion render the complete value instantly (below the fold, so arming
// empty causes no visible flash). Read-only + tabIndex -1: it is a picture of the form, not the form.
export function TypeIn({ text, label, id }: { text: string; label?: string; id?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [shown, setShown] = useState(text);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const el = ref.current;
    if (!el) return;
    setShown('');
    let timer = 0;
    const obs = new IntersectionObserver(
      ([e]) => {
        if (!e?.isIntersecting) return;
        obs.disconnect();
        const per = Math.max(12, Math.round(900 / text.length));
        let i = 0;
        const step = () => {
          i += 1;
          setShown(text.slice(0, i));
          if (i < text.length) timer = window.setTimeout(step, per);
        };
        step();
      },
      { rootMargin: '-10% 0px' },
    );
    obs.observe(el);
    return () => {
      obs.disconnect();
      if (timer) clearTimeout(timer);
    };
  }, [text]);

  return (
    <div ref={ref}>
      <Input label={label} id={id} value={shown} readOnly tabIndex={-1} aria-hidden="true" />
    </div>
  );
}
