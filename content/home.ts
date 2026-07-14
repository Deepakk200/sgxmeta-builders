import { homeSchema, PROGRAM_PHASES, type Home, type Hero } from './schema';

const emptyHero: Hero = { eyebrow: '', headline: '', subhead: '' };

// TODO(content): phase-keyed hero + homepage section strings (§5.1, §2.6). Intentionally
// EMPTY until copy is provided. Components read these per current phase — no `if (phase)`
// copy lives in a component (Invariant 7).
export const home: Home = homeSchema.parse({
  hero: Object.fromEntries(PROGRAM_PHASES.map((p) => [p, emptyHero])),
  buildersReceiveTitle: '',
  applicationPreviewNote: '',
});
