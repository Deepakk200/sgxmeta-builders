import { z } from 'zod';

// Content schemas (Blueprint §7, C-10). Every text field is `z.string()` — an EMPTY
// string is valid, so the app is fully functional while copy is pending (owner directive,
// 2026-07-14). No copy is invented here; completeness is tracked in STATE.md rather than
// hard-failing the build (documented deviation from E06's "missing content fails build").
// Fill the content/*.ts modules and content/**/*.mdx files when the real words arrive.

export const PROGRAM_PHASES = [
  'announced',
  'open',
  'closing_soon',
  'closed',
  'in_review',
  'cohort_active',
  'complete',
] as const;

export const uiSchema = z.object({
  skipToContent: z.string(),
  openMenu: z.string(),
  closeMenu: z.string(),
  apply: z.string(),
  readProgram: z.string(),
  allQuestions: z.string(),
  startOver: z.string(),
  submit: z.string(),
  submitting: z.string(),
  draftRestored: z.string(),
  noscript: z.string(),
  errorGeneric: z.string(),
});
export type Ui = z.infer<typeof uiSchema>;

export const heroSchema = z.object({
  eyebrow: z.string(),
  headline: z.string(),
  subhead: z.string(),
});
export type Hero = z.infer<typeof heroSchema>;

export const homeSchema = z.object({
  hero: z.record(z.enum(PROGRAM_PHASES), heroSchema),
  buildersReceiveTitle: z.string(),
  applicationPreviewNote: z.string(),
});
export type Home = z.infer<typeof homeSchema>;

export const propositionSchema = z.object({
  ordinal: z.string(),
  heading: z.string(),
  body: z.string(),
});
export type Proposition = z.infer<typeof propositionSchema>;

export const timelineNodeSchema = z.object({
  id: z.string(),
  label: z.string(),
  at: z.date(),
});
export type TimelineNode = z.infer<typeof timelineNodeSchema>;

// FAQ items are authored as MDX with a STABLE id (§5.3, §11.2) — the contract for
// deep-linking and the FAQPage schema. This is the parsed shape.
export const faqItemSchema = z.object({
  id: z.string(),
  group: z.string(),
  question: z.string(),
  answer: z.string(),
});
export type FaqItem = z.infer<typeof faqItemSchema>;

export const legalFrontmatterSchema = z.object({
  title: z.string(),
  updatedAt: z.string(),
});
export type LegalFrontmatter = z.infer<typeof legalFrontmatterSchema>;
