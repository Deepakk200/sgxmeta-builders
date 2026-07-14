import { z } from 'zod';
import { propositionSchema, type Proposition } from './schema';

// TODO(content): three propositions for "Why this program" (§5.1). Intentionally an EMPTY
// array until copy is provided — the section renders its structure with no items today.
export const propositions: Proposition[] = z.array(propositionSchema).parse([]);
