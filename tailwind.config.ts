import type { Config } from 'tailwindcss';
import { breakpoints } from './constants/breakpoints';

// Single source of truth (§9.1): screens are derived from constants/breakpoints.ts.
// Two definitions for one breakpoint is banned.
const screens = Object.fromEntries(
  Object.entries(breakpoints).map(([name, px]) => [name, `${px}px`]),
) as Record<keyof typeof breakpoints, string>;

const config: Config = {
  content: [
    './app/**/*.{ts,tsx,mdx}',
    './components/**/*.{ts,tsx}',
    './features/**/*.{ts,tsx}',
    './content/**/*.{ts,tsx,mdx}',
  ],
  theme: {
    screens,
    extend: {},
  },
  plugins: [],
};

export default config;