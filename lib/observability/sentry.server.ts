import * as Sentry from '@sentry/nextjs';

// Server Sentry with PII scrubbing ON (§12.9): no default PII, drop identity,
// strip request cookies/headers/body before anything leaves the process.
export function initSentryServer(): void {
  Sentry.init({
    dsn: process.env.NEXT_PUBLIC_SENTRY_DSN,
    tracesSampleRate: 0.1,
    sendDefaultPii: false,
    beforeSend(event) {
      delete event.user;
      if (event.request) {
        delete event.request.cookies;
        delete event.request.headers;
        delete event.request.data;
      }
      return event;
    },
  });
}