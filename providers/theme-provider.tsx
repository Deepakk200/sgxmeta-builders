'use client';
// Thin client wrapper over next-themes so the root layout can stay a Server
// Component. All props (attribute, defaultTheme, enableSystem,
// disableTransitionOnChange, and the CSP `nonce` per ADR-0002) forward straight
// through — this file adds a client boundary, nothing else.
import { ThemeProvider as NextThemesProvider } from 'next-themes';
import type { ComponentProps } from 'react';

export function ThemeProvider(props: ComponentProps<typeof NextThemesProvider>) {
  return <NextThemesProvider {...props} />;
}
