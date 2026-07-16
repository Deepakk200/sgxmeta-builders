'use client';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { MobileMenu } from './mobile-menu';

// Header — the Sagenex navbar. Over the dark home hero ("/") it is FULLY TRANSPARENT and overlays
// the hero (absolute; no bar, border, or backdrop-blur); on the light interior routes it keeps a
// solid dark bar so the white links stay readable. It is a client component only to read the route.
// Product links are fixed (parent-Sagenex products), placeholders (#) pending real destinations.
type Item = { href: string; label: string };

const NAV: Item[] = [
  { href: '#', label: 'SGGOLD' },
  { href: '#', label: 'SGBN' },
  { href: '#', label: 'SGSE' },
  { href: '#', label: 'SGChain' },
  { href: '#', label: 'SG5Traders' },
  { href: '#', label: 'Download App' },
];
const LOGIN: Item = { href: '#', label: 'Login' };

export function Header() {
  const overHero = usePathname() === '/';
  return (
    <header
      className={
        overHero
          ? 'absolute inset-x-0 top-0 z-[100]'
          : 'sticky top-0 z-[100] border-b border-[rgba(255,255,255,0.1)] bg-[rgba(11,8,9,0.92)] backdrop-blur-xl'
      }
    >
      {/* px-4 md:px-6 + max-w-shell mirrors the Container so the logo left-aligns with the hero. */}
      <div className="mx-auto flex h-[72px] w-full max-w-[1440px] items-center justify-between gap-4 px-4 md:px-6">
        <Link
          href="/"
          className="flex shrink-0 items-center gap-2.5 rounded-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#fff]"
        >
          <Image src="/logo5.webp" alt="" width={40} height={40} priority className="h-9 w-9 object-contain" />
          <span className="text-[19px] font-semibold tracking-[-0.01em] text-[#f6f3f4]">Sagenex</span>
        </Link>

        <nav aria-label="Primary" className="hidden items-center gap-7 lg:flex xl:gap-9">
          {NAV.map((i) => (
            <Link
              key={i.label}
              href={i.href}
              className="whitespace-nowrap text-[15px] font-medium text-[#f5f5f7] underline-offset-[7px] decoration-2 decoration-transparent transition-[color,text-decoration-color] duration-150 hover:decoration-[#e11d3a] hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#fff]"
            >
              {i.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <Link
            href={LOGIN.href}
            className="inline-flex h-9 items-center justify-center rounded-full bg-[#e11d3a] px-5 text-[13px] font-semibold text-white shadow-[0_8px_24px_-8px_rgba(225,29,58,0.55)] transition-[background-color,transform] duration-150 hover:-translate-y-px hover:bg-[#c1152f] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#fff] lg:h-10 lg:px-6 lg:text-[14px]"
          >
            {LOGIN.label}
          </Link>
          <MobileMenu items={NAV} login={LOGIN} />
        </div>
      </div>
    </header>
  );
}
