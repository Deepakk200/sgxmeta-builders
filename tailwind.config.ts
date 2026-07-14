import type { Config } from 'tailwindcss';
import { breakpoints } from './constants/breakpoints';
import { radius } from './constants/spacing';
import { zIndex } from './constants/z-index';

// Single source of truth (§9.1): screens are derived from constants/breakpoints.ts.
const screens = Object.fromEntries(
  Object.entries(breakpoints).map(([name, px]) => [name, `${px}px`]),
) as Record<keyof typeof breakpoints, string>;

const zIndexScale = Object.fromEntries(
  Object.entries(zIndex).map(([name, value]) => [name, String(value)]),
) as Record<keyof typeof zIndex, string>;

const config: Config = {
  content: [
    './app/**/*.{ts,tsx,mdx}',
    './components/**/*.{ts,tsx}',
    './features/**/*.{ts,tsx}',
    './content/**/*.{ts,tsx,mdx}',
  ],
  theme: {
    // screens / colors / borderRadius / zIndex are REPLACED, not extended: Tailwind's
    // default palette is removed so `bg-blue-500` cannot resolve (§8.1). Every colour is
    // a semantic token backed by a CSS variable — no literal value reaches this file (SC-8).
    screens,
    colors: {
      transparent: 'transparent',
      current: 'currentColor',
      inherit: 'inherit',
      surface: 'var(--surface)',
      'surface-raised': 'var(--surface-raised)',
      hairline: 'var(--border-hairline)',
      strong: 'var(--border-strong)',
      primary: 'var(--text-primary)',
      secondary: 'var(--text-secondary)',
      muted: 'var(--text-muted)',
      accent: 'var(--accent)',
      'accent-bg': 'var(--accent-bg)',
      'accent-contrast': 'var(--accent-contrast)',
      focus: 'var(--focus-ring)',
      'signal-red': 'var(--signal-red)',
      'signal-green': 'var(--signal-green)',

      // THE MANIFEST palette (Design Constitution, CLAUDE.md) — the authoritative names.
      paper: 'var(--paper)',
      'paper-raised': 'var(--paper-raised)',
      ink: 'var(--ink)',
      'ink-soft': 'var(--ink-soft)',
      slate: 'var(--slate)',
      mist: 'var(--mist)',
      ultramarine: 'var(--ultramarine)',
      'ultramarine-veil': 'var(--ultramarine-veil)',
      copper: 'var(--copper)',
      error: 'var(--error)',
    },
    borderRadius: {
      none: '0',
      sm: `${radius.sm}px`,
      DEFAULT: `${radius.DEFAULT}px`,
      md: `${radius.md}px`,
      full: `${radius.full}px`,
    },
    zIndex: zIndexScale,
    extend: {
      // Container widths (§8.4). The only home for these literals.
      maxWidth: {
        prose: '680px',
        content: '1080px',
        wide: '1280px',
        shell: '1440px', // Manifest shell (Design Constitution)
      },
      // THE MANIFEST type + motion + elevation (Design Constitution, CLAUDE.md).
      fontFamily: {
        display: ['var(--font-display)', 'ui-serif', 'serif'], // Instrument Serif
        'display-italic': ['var(--font-instrument-serif-italic)', 'ui-serif', 'serif'],
        sans: ['var(--font-geist-sans)', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        mono: ['var(--font-geist-mono)', 'ui-monospace', 'monospace'],
      },
      // Display scale (desktop 96 / 64 / 40), fluid down. Only the serif is allowed to be large.
      fontSize: {
        d1: ['clamp(2.75rem, 1.4rem + 6vw, 6rem)', { lineHeight: '1', letterSpacing: '-0.02em' }],
        d2: ['clamp(2.25rem, 1.5rem + 3.4vw, 4rem)', { lineHeight: '1.02', letterSpacing: '-0.015em' }],
        d3: ['clamp(1.75rem, 1.4rem + 1.6vw, 2.5rem)', { lineHeight: '1.05', letterSpacing: '-0.01em' }],
        lede: ['1.25rem', { lineHeight: '1.5', letterSpacing: '-0.005em' }], // 20 — section intros
      },
      boxShadow: {
        1: '0 1px 2px #10131808', // the one elevation step
      },
      transitionTimingFunction: {
        manifest: 'cubic-bezier(0.16, 1, 0.3, 1)',
      },
    },
  },
  plugins: [],
};

export default config;
