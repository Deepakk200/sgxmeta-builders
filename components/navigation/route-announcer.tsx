'use client';
// RouteAnnouncer (§4.6): on navigation, move focus to the page <h1> and announce the route in
// a polite live region — without this an SPA is a maze for keyboard/screen-reader users. This
// is the separate root-layout client component §6.1 lists; it does NOT consume one of the six.
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';

export function RouteAnnouncer() {
  const pathname = usePathname();
  const [message, setMessage] = useState('');
  const first = useRef(true);

  useEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    document.getElementById('page-title')?.focus();
    setMessage(document.title || pathname);
  }, [pathname]);

  return (
    <div aria-live="polite" aria-atomic="true" className="sr-only">
      {message}
    </div>
  );
}
