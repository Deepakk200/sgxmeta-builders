import type { ReactNode } from 'react';

// PageHeader (§6.2): breadcrumb + eyebrow + h1 + lede. The <h1> is FOCUSABLE (tabIndex -1)
// so the route announcer (§4.6) can move focus to it on navigation. breadcrumb + eyebrow are
// passed in (Breadcrumb is E09); title/lede bind to the content layer at the call site. The
// lede uses the `type-lede` class directly (the boundaries rule keeps components from
// importing sibling components across subfolders).
export function PageHeader({
  breadcrumb,
  eyebrow,
  title,
  lede,
}: {
  breadcrumb?: ReactNode;
  eyebrow?: ReactNode;
  title: ReactNode;
  lede?: ReactNode;
}) {
  return (
    <header>
      {breadcrumb}
      {eyebrow}
      <h1 id="page-title" tabIndex={-1} className="type-display-1 focus:outline-none">
        {title}
      </h1>
      {lede ? <p className="type-lede text-secondary">{lede}</p> : null}
    </header>
  );
}
