'use client';
// CLIENT BOUNDARY (§6.1): the animated mobile drawer (Radix Dialog — a11y focus-trap + Esc for
// free). Dark Sagenex navbar variant. A leaf; open/close motion lives in styles/nav.css.
import Link from 'next/link';
import Image from 'next/image';
import { useState } from 'react';
import * as Dialog from '@radix-ui/react-dialog';

type Item = { href: string; label: string };

export function MobileMenu({ items, login }: { items: Item[]; login: Item }) {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);
  return (
    <Dialog.Root open={open} onOpenChange={setOpen}>
      <Dialog.Trigger
        aria-label="Open menu"
        className="grid h-10 w-10 place-items-center rounded-lg text-[#f6f3f4] transition-colors hover:bg-[rgba(255,255,255,0.06)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#fff] lg:hidden"
      >
        <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" aria-hidden="true">
          <path d="M3 6h18M3 12h18M3 18h18" />
        </svg>
      </Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Overlay className="nav-overlay fixed inset-0 z-[60] bg-[rgba(0,0,0,0.62)] backdrop-blur-sm" />
        <Dialog.Content className="nav-panel fixed inset-x-0 top-0 z-[70] border-b border-[rgba(255,255,255,0.1)] bg-[rgba(11,8,9,0.98)] px-5 pb-6 pt-4 backdrop-blur-xl">
          <Dialog.Title className="sr-only">Sagenex navigation</Dialog.Title>
          <div className="flex items-center justify-between">
            <span className="flex items-center gap-2.5">
              <Image src="/logo5.webp" alt="" width={36} height={36} className="h-8 w-8 object-contain" />
              <span className="text-[18px] font-semibold text-[#f6f3f4]">Sagenex</span>
            </span>
            <Dialog.Close
              aria-label="Close menu"
              className="grid h-10 w-10 place-items-center rounded-lg text-[#f6f3f4] transition-colors hover:bg-[rgba(255,255,255,0.06)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#fff]"
            >
              <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" aria-hidden="true">
                <path d="M6 6l12 12M18 6L6 18" />
              </svg>
            </Dialog.Close>
          </div>

          <nav aria-label="Primary" className="mt-5 flex flex-col">
            {items.map((i) => (
              <Link
                key={i.label}
                href={i.href}
                onClick={close}
                className="border-b border-[rgba(255,255,255,0.08)] py-3.5 text-[15px] font-medium text-[rgba(246,243,244,0.86)] transition-colors hover:text-[#f6f3f4] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#fff]"
              >
                {i.label}
              </Link>
            ))}
          </nav>

          <Link
            href={login.href}
            onClick={close}
            className="mt-6 flex h-12 items-center justify-center rounded-full bg-[#e11d3a] text-[15px] font-semibold text-white shadow-[0_10px_28px_-10px_rgba(225,29,58,0.6)] transition-colors hover:bg-[#c1152f] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#fff]"
          >
            {login.label}
          </Link>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
