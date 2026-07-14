'use client';
// CLIENT BOUNDARY 3 of 6 (§6.1): the full-screen mobile menu (Radix Dialog, used directly —
// E01's boundaries rule blocks components→components/ui). A leaf. Apply stays in the header
// (§4.2). The theme toggle is passed in as a prop (a client element rendered by the app layer).
import Link from 'next/link';
import { useState, type ReactNode } from 'react';
import * as Dialog from '@radix-ui/react-dialog';

type Item = { href: string; label: string };

export function MobileMenu({
  items,
  footerItems,
  openLabel,
  closeLabel,
  menuTitle,
  themeToggle,
}: {
  items: Item[];
  footerItems: Item[];
  openLabel: string;
  closeLabel: string;
  menuTitle: string;
  themeToggle: ReactNode;
}) {
  const [open, setOpen] = useState(false);
  return (
    <Dialog.Root open={open} onOpenChange={setOpen}>
      <Dialog.Trigger aria-label={openLabel} className="text-primary md:hidden">
        <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth={1.5} aria-hidden="true">
          <path d="M3 6h18M3 12h18M3 18h18" strokeLinecap="round" />
        </svg>
      </Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-modal bg-surface/95 backdrop-blur-sm" />
        <Dialog.Content className="fixed inset-0 z-modal bg-surface">
          <Dialog.Title className="sr-only">{menuTitle}</Dialog.Title>
          <div className="flex h-full flex-col p-6">
            <Dialog.Close aria-label={closeLabel} className="self-end text-primary">
              <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth={1.5} aria-hidden="true">
                <path d="M6 6l12 12M18 6L6 18" strokeLinecap="round" />
              </svg>
            </Dialog.Close>
            <nav aria-label="Primary" className="mt-8 flex flex-col gap-6">
              {items.map((i) => (
                <Link key={i.href} href={i.href} onClick={() => setOpen(false)} className="type-display-3 text-primary">
                  {i.label}
                </Link>
              ))}
            </nav>
            <div className="mt-auto flex flex-col gap-3 border-t border-hairline pt-6">
              {footerItems.map((i) => (
                <Link key={i.href} href={i.href} onClick={() => setOpen(false)} className="text-secondary">
                  {i.label}
                </Link>
              ))}
              {themeToggle}
            </div>
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
