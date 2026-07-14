import type { ReactNode } from 'react';

// The ONLY component that sets horizontal padding + content max-width (§ Layout, CLAUDE.md).
// content 1280 (default) · shell 1440 · prose 680. Gutters: 16 mobile / 24 desktop.
type Width = 'content' | 'shell' | 'prose' | 'full';

const WIDTH: Record<Width, string> = {
  content: 'max-w-wide', // 1280
  shell: 'max-w-shell', // 1440
  prose: 'max-w-prose', // 680
  full: '',
};

export function Container({
  width = 'content',
  className = '',
  children,
}: {
  width?: Width;
  className?: string;
  children: ReactNode;
}) {
  return <div className={`mx-auto w-full px-4 md:px-6 ${WIDTH[width]} ${className}`}>{children}</div>;
}
