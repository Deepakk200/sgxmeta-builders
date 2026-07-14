import type { ReactNode } from 'react';

// The editorial split (§8.4, §10.2, N-4). CONTENT-FIRST DOM ORDER — content is first in the
// DOM (so keyboard users reach the <h1> before the rail) and placed in the right column by
// CSS grid; the rail is second in the DOM, placed left, and sticky. Below lg the rail is
// DROPPED (not squeezed). The rail's content (MarginIndex/Breadcrumb) is passed in (E09).
export function MarginRail({ rail, children }: { rail?: ReactNode; children: ReactNode }) {
  // Rail off (e.g. the homepage): full-width content, no grid shift.
  if (!rail) return <>{children}</>;
  return (
    <div className="lg:grid lg:grid-cols-[200px_48px_minmax(0,1fr)]">
      <div className="min-w-0 lg:col-start-3">{children}</div>
      {rail ? (
        <div className="hidden lg:col-start-1 lg:row-start-1 lg:block">
          <div className="sticky top-24">{rail}</div>
        </div>
      ) : null}
    </div>
  );
}
