'use client';
// CLIENT BOUNDARY 2 of 6 (§6.1): usePathname for the active state. A leaf. Active state
// carries TWO channels — accent + underline — plus aria-current (§4.5).
import Link from 'next/link';
import { usePathname } from 'next/navigation';

export function NavLink({ href, label }: { href: string; label: string }) {
  const pathname = usePathname();
  const active = pathname === href;
  return (
    <Link
      href={href}
      aria-current={active ? 'page' : undefined}
      className={`transition-colors ${active ? 'text-accent underline underline-offset-4' : 'text-secondary hover:text-primary'}`}
    >
      {label}
    </Link>
  );
}
