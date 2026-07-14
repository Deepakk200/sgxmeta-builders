import type { ReactNode } from 'react';

// Vertical stack with a token gap (§6.2). `gap` is in 4px units (the Tailwind spacing scale).
export function Stack({
  gap = 6,
  className = '',
  children,
}: {
  gap?: number;
  className?: string;
  children: ReactNode;
}) {
  return (
    <div className={`flex flex-col ${className}`} style={{ gap: `${gap * 0.25}rem` }}>
      {children}
    </div>
  );
}
