'use client';
import { useEffect, useState } from 'react';
import { breakpoints, type Breakpoint } from '@/constants/breakpoints';

// Reads the SINGLE breakpoint definition (§9.1) — never a second source. Returns whether the
// viewport is at least `min`.
export function useMediaQuery(min: Breakpoint): boolean {
  const [matches, setMatches] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia(`(min-width: ${breakpoints[min]}px)`);
    const update = () => setMatches(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, [min]);
  return matches;
}
