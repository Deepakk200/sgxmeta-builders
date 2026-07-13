'use client';

import * as Sentry from '@sentry/nextjs';

// Client Sentry with PII scrubbing ON (§12.9): no default PII, no session replay,
// drop user identity before send.
export function initSentryClient(): void {
  Sentry.init({
    dsn: process.env.NEXT_PUBLIC_SENTRY_DSN,
    tracesSampleRate: 0.1,
    replaysSessionSampleRate: 0,
    replaysOnErrorSampleRate: 0,
    sendDefaultPii: false,
    beforeSend(event) {
      delete event.user;
      return event;
    },
  });
}