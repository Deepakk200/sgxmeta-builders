import type { ButtonHTMLAttributes, ReactNode } from 'react';

// Button (§8.5). Four variants; `primary` is Apply and nothing else. No shadow, no gradient,
// no transform on hover — 120ms colour/opacity only (§8.3: elevation is surface + hairline,
// never box-shadow; stylelint fails the build on one). `buttonClass` lets a Next <Link> render
// as a CTA without duplicating styles. Sizes are the §8.3 control heights: md 48 (default) ·
// lg 56 (hero CTA only — the focal action, per the Premium Light Theme directive).
type Variant = 'primary' | 'secondary' | 'ghost' | 'link';
type Size = 'md' | 'lg';

const BASE =
  'inline-flex items-center justify-center rounded transition-colors duration-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus disabled:opacity-50';

// Filled / bordered controls take a height token; ghost + link set their own geometry.
const SIZE: Record<Size, string> = {
  md: 'h-12 px-6', // 48
  lg: 'h-14 px-8', // 56 — hero CTA only (§8.3)
};

const VARIANT: Record<Variant, string> = {
  primary: 'bg-accent-bg text-accent-contrast hover:opacity-90',
  secondary: 'border border-strong bg-surface-raised text-primary hover:border-accent',
  ghost: 'h-11 px-3 text-secondary hover:text-primary',
  link: 'text-accent underline underline-offset-2',
};

const SIZED = new Set<Variant>(['primary', 'secondary']);

export function buttonClass(
  variant: Variant = 'secondary',
  { size = 'md', className = '' }: { size?: Size; className?: string } = {},
): string {
  const sizing = SIZED.has(variant) ? SIZE[size] : '';
  return `${BASE} ${sizing} ${VARIANT[variant]} ${className}`.replace(/\s+/g, ' ').trim();
}

export function Button({
  variant = 'secondary',
  size = 'md',
  className = '',
  children,
  ...props
}: {
  variant?: Variant;
  size?: Size;
  className?: string;
  children: ReactNode;
} & ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button className={buttonClass(variant, { size, className })} {...props}>
      {children}
    </button>
  );
}
