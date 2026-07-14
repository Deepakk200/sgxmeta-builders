'use client';
// ThemeToggle — rendered inside the ThemeProvider boundary, so it does NOT consume
// a new client boundary. A labelled, keyboard-operable control with a visible focus
// ring and a ≥44px target. Colour is never the only channel (the label + text change).
import { useTheme } from 'next-themes';
import { useEffect, useState } from 'react';

export function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  const isDark = resolvedTheme === 'dark';

  return (
    <button
      type="button"
      onClick={() => setTheme(isDark ? 'light' : 'dark')}
      aria-label={mounted ? `Switch to ${isDark ? 'light' : 'dark'} theme` : 'Switch theme'}
      className="type-mono inline-flex h-11 min-w-11 items-center justify-center rounded border border-strong px-3 text-secondary transition-colors hover:text-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus"
    >
      <span aria-hidden="true">{mounted ? (isDark ? 'Light' : 'Dark') : ' '}</span>
    </button>
  );
}
