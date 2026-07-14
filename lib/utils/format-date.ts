// Format a UTC instant in a NAMED timezone (Blueprint §2.6, N-8): a builder in Auckland
// and one in San Francisco are 21 hours apart, so the zone is always named. Intl only —
// no date library (§12.6). Server components pass 'UTC'; a client enhancement can pass
// the visitor's resolved zone later.
export function formatInstant(at: Date, timeZone = 'UTC'): string {
  return new Intl.DateTimeFormat('en-GB', {
    timeZone,
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
    timeZoneName: 'short',
  }).format(at);
}

export function toIsoInstant(at: Date): string {
  return at.toISOString();
}
