'use client';
// Dialog — shadcn/Radix, STRIPPED on entry (ADR-0003). We keep Radix's behaviour (focus
// trap, Escape, scroll lock, focus restoration) and remove its visual layer. Full-screen
// panel (not a drawer) on a zero-chroma scrim.
import * as DialogPrimitive from '@radix-ui/react-dialog';
import type { ComponentProps, ReactNode } from 'react';

export const Dialog = DialogPrimitive.Root;
export const DialogTrigger = DialogPrimitive.Trigger;
export const DialogClose = DialogPrimitive.Close;
export const DialogTitle = DialogPrimitive.Title;

export function DialogContent({ children, ...props }: ComponentProps<typeof DialogPrimitive.Content> & { children: ReactNode }) {
  return (
    <DialogPrimitive.Portal>
      <DialogPrimitive.Overlay className="fixed inset-0 z-modal bg-surface/95 backdrop-blur-sm" />
      <DialogPrimitive.Content className="fixed inset-0 z-modal bg-surface" {...props}>
        {children}
      </DialogPrimitive.Content>
    </DialogPrimitive.Portal>
  );
}
