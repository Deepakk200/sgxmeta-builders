import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import { programConfig } from '@/config/program';
import { getProgramPhase, isApplyOpen } from '@/lib/program/get-phase';
import { APPLY_PATH, PROGRAM_PATH } from '@/config/routes';

// Per-request CSP nonce + the §13.1 security header set + the /apply phase guard. Runs
// at the edge on every page request. The nonce is passed to the app via the `x-nonce`
// request header; the root layout reads it and threads it into next-themes (ADR-0002).
//
// Strict, nonce-based CSP: script-src carries the nonce + strict-dynamic and NO
// unsafe-inline. (style-src keeps 'unsafe-inline' — style nonces are impractical and
// §13.1 bans unsafe-inline for SCRIPTS specifically.) In development, 'unsafe-eval'
// is allowed so React Fast Refresh works; production is strict.
export function middleware(request: NextRequest) {
  // Phase guard (§2.6, Invariant 3): /apply is reachable only while applications are open.
  // Outside open/closing_soon it 308s to /program AT THE EDGE — nobody writes 1,200 words
  // into a form that will reject them for arriving late.
  if (request.nextUrl.pathname === APPLY_PATH) {
    const phase = getProgramPhase(programConfig, new Date());
    if (!isApplyOpen(phase)) {
      const url = request.nextUrl.clone();
      url.pathname = PROGRAM_PATH;
      return NextResponse.redirect(url, 308);
    }
  }

  const bytes = new Uint8Array(16);
  crypto.getRandomValues(bytes);
  const nonce = btoa(String.fromCharCode(...bytes));

  const isDev = process.env.NODE_ENV !== 'production';
  const scriptSrc = ["'self'", `'nonce-${nonce}'`, "'strict-dynamic'", isDev ? "'unsafe-eval'" : '']
    .filter(Boolean)
    .join(' ');

  const csp = [
    `default-src 'self'`,
    `script-src ${scriptSrc}`,
    `style-src 'self' 'unsafe-inline'`,
    `img-src 'self' data: blob:`,
    `font-src 'self'`,
    `connect-src 'self'`,
    `object-src 'none'`,
    `base-uri 'self'`,
    `form-action 'self'`,
    `frame-ancestors 'none'`,
    `upgrade-insecure-requests`,
  ].join('; ');

  const requestHeaders = new Headers(request.headers);
  requestHeaders.set('x-nonce', nonce);
  requestHeaders.set('content-security-policy', csp);

  const response = NextResponse.next({ request: { headers: requestHeaders } });
  response.headers.set('content-security-policy', csp);
  response.headers.set('Strict-Transport-Security', 'max-age=63072000; includeSubDomains; preload');
  response.headers.set('X-Content-Type-Options', 'nosniff');
  response.headers.set('Referrer-Policy', 'strict-origin-when-cross-origin');
  response.headers.set('Permissions-Policy', 'camera=(), microphone=(), geolocation=(), browsing-topics=()');
  response.headers.set('Cross-Origin-Opener-Policy', 'same-origin');
  return response;
}

export const config = {
  // Run on everything except static assets and image optimizer output.
  matcher: ['/((?!_next/static|_next/image|favicon.ico|robots.txt|sitemap.xml).*)'],
};
