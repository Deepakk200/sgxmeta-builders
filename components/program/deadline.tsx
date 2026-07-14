import { formatInstant, toIsoInstant } from '@/lib/utils/format-date';

// Deadline (Blueprint §16, §2.6). Renders a UTC instant as a machine-readable <time> with
// a NAMED zone. A fact, not urgency — no countdown clock. The surrounding sentence is copy
// supplied by the content layer; this component only formats the instant. tabular-nums so
// the figures never jitter.
export function Deadline({ at }: { at: Date }) {
  return (
    <time className="type-mono tabular text-muted" dateTime={toIsoInstant(at)}>
      {formatInstant(at)}
    </time>
  );
}
