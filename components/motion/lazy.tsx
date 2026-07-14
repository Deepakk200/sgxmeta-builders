'use client';
// The SINGLE Framer Motion entry point (§8.7). This is the one file allowed to import
// 'framer-motion'; everything else imports from here, so feature code never pulls the full
// `motion` bundle. Wrap any motion tree in <MotionProvider> (LazyMotion loads domMax — layout
// animations for layoutId + AnimatePresence) and use the lightweight `m` components only.
// eslint-disable-next-line no-restricted-imports -- sanctioned single import site (§8.7)
import { LazyMotion, domMax, m, AnimatePresence, MotionConfig } from 'framer-motion';
import type { ReactNode } from 'react';

export function MotionProvider({ children }: { children: ReactNode }) {
  return (
    <LazyMotion features={domMax} strict>
      {children}
    </LazyMotion>
  );
}

export { m, AnimatePresence, MotionConfig };
