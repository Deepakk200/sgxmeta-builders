import { getUi } from '@/lib/content';

// Skip link (§10.1): FIRST in tab order, jumps to #main. Visually hidden until focused. The
// label is a functional a11y affordance from the content layer (`ui.skipToContent`).
export function SkipToContent() {
  const ui = getUi();
  return (
    <a
      href="#main"
      className="sr-only rounded bg-surface-raised px-4 py-2 outline-2 outline-focus focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-toast focus:outline"
    >
      {ui.skipToContent}
    </a>
  );
}
