// Fonts (Blueprint §8.2, §12.5).
// Newsreader is fetched at BUILD time by next/font/google and self-hosted by Next;
// there is NO runtime request to Google Fonts. next/font adds a size-adjust-matched
// fallback (adjustFontFallback, on by default) so `display: swap` causes zero CLS.
//
// Geist Sans / Geist Mono come from the official `geist` package (self-hosted woff2,
// variable) and are imported directly in app/layout.tsx.
import { Newsreader, Instrument_Serif } from 'next/font/google';

// Instrument Serif — THE display face per the Design Constitution (CLAUDE.md). 400 only,
// used at ≥40px. Fetched at BUILD time by next/font/google and self-hosted (no runtime CDN
// request). Preloaded + adjustFontFallback (default on) → a size-matched fallback, so the H1
// shows no FOUT/CLS on swap.
export const instrumentSerif = Instrument_Serif({
  subsets: ['latin'],
  weight: '400',
  display: 'swap',
  variable: '--font-instrument-serif',
  preload: true,
});

// Preloaded: Newsreader is an above-the-fold display face on / and elsewhere.
export const newsreader = Newsreader({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-newsreader',
  preload: true,
});

// Instrument Serif Italic — the SAME display family, italic style. Used for the single highlighted
// word in §03's heading (a true italic, never a synthetic oblique — §8.1). Same three-family budget.
export const instrumentSerifItalic = Instrument_Serif({
  subsets: ['latin'],
  weight: '400',
  style: 'italic',
  display: 'swap',
  variable: '--font-instrument-serif-italic',
  preload: false,
});

// Newsreader Italic — Reference routes ONLY (Geist Sans has no true italic, and a
// synthetic oblique is not acceptable, N-2). Its `.variable` is applied only by the
// Reference layout (E10), so the italic woff2 is never fetched on / or /apply.
// Not preloaded.
export const newsreaderItalic = Newsreader({
  subsets: ['latin'],
  display: 'swap',
  style: 'italic',
  variable: '--font-newsreader-italic',
  preload: false,
});
