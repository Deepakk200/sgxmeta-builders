import { programConfig } from '@/config/program';
import { timelineNodeSchema, type TimelineNode } from './schema';
import { z } from 'zod';

// Timeline nodes (§5.1). DATES derive from the phase-machine config (env-overridable);
// LABELS are content, EMPTY until copy is provided (TODO). Five nodes.
export const timeline: TimelineNode[] = z.array(timelineNodeSchema).parse([
  { id: 'open', label: '', at: programConfig.opensAt },
  { id: 'close', label: '', at: programConfig.closesAt },
  { id: 'interviews', label: '', at: programConfig.closesAt },
  { id: 'cohort', label: '', at: programConfig.cohortStartsAt },
  { id: 'demo', label: '', at: programConfig.demoDayAt },
]);
