// §07 Application — the "intelligence" behind the AI Builder Workspace. Pure, synchronous, and
// dependency-free: a handful of keyword rules that read a typed idea and return what a reviewer
// would notice — the product categories, likely features, a specificity score, the journey stage,
// and the architecture a build of this shape implies. No model call; deterministic so it is fast,
// testable (detect.test.ts), and safe to run on every keystroke behind a useMemo.

export const PRODUCT_TYPES = [
  'SaaS',
  'Website',
  'AI',
  'Mobile',
  'Enterprise',
  'Marketplace',
  'Dashboard',
  'CRM',
  'Payments',
  'Analytics',
] as const;
export type ProductType = (typeof PRODUCT_TYPES)[number];

// Category detection. Ordered; a type matches if any of its cues appear. `\b` keeps "ai" from
// firing inside "email" / "maintain".
const TYPE_CUES: Record<ProductType, RegExp> = {
  SaaS: /\b(saas|subscriptions?|b2b|multi[-\s]?tenant|seats?|self[-\s]?serve)\b/i,
  Website: /\b(website|web ?site|landing|marketing site|portfolio|blog|cms)\b/i,
  AI: /\b(ai|a\.i\.|ml|machine learning|llm|gpt|models?|assistants?|chat ?bots?|agents?|generative|recommendations?)\b/i,
  Mobile: /\b(mobile|ios|android|app ?store|native app|on the go|phones?)\b/i,
  Enterprise: /\b(enterprise|sso|saml|rbac|compliance|audit|on[-\s]?prem|back[-\s]?office|internal tool)\b/i,
  Marketplace: /\b(marketplace|two[-\s]?sided|buyers?|sellers?|vendors?|listings?|bookings?)\b/i,
  Dashboard: /\b(dashboards?|reporting|metrics|charts?|kpis?|monitor(ing)?)\b/i,
  CRM: /\b(crm|leads?|pipeline|contacts?|deals?|outreach)\b/i,
  Payments: /\b(payments?|billing|checkout|stripe|invoic\w*|payouts?|wallets?)\b/i,
  Analytics: /\b(analytics|tracking|events?|funnels?|cohorts?|insights?)\b/i,
};

export function detectTypes(idea: string): ProductType[] {
  return PRODUCT_TYPES.filter((t) => TYPE_CUES[t].test(idea));
}

// Domain → features. The first matching domain wins (an idea is usually one domain); this is what
// makes the panel feel like it understood the idea rather than pattern-matched a word.
const FEATURE_RULES: { cue: RegExp; features: string[] }[] = [
  { cue: /\b(health\w*|clinic|patients?|medical|doctors?|hospitals?|care)\b/i, features: ['Appointments', 'Patient portal', 'Medical dashboard', 'Scheduling', 'Notifications'] },
  { cue: /\b(marketplace|two[-\s]?sided|vendors?|sellers?|listings?|bookings?)\b/i, features: ['Payments', 'Search', 'Chat', 'Maps', 'Admin panel', 'Analytics'] },
  { cue: /\b(fin ?tech|bank\w*|lending|wallets?|invoic\w*|payments?)\b/i, features: ['Payments', 'Ledger', 'KYC checks', 'Dashboards', 'Notifications'] },
  { cue: /\b(education|learn\w*|courses?|students?|schools?|lms|training)\b/i, features: ['Courses', 'Enrollment', 'Progress tracking', 'Quizzes', 'Certificates'] },
  { cue: /\b(e[-\s]?commerce|shop\w*|stores?|retail|carts?|checkout)\b/i, features: ['Catalog', 'Cart', 'Payments', 'Orders', 'Search', 'Reviews'] },
  { cue: /\b(logistics|deliver\w*|fleets?|dispatch|shipping|supply|crews?)\b/i, features: ['Routing', 'Live tracking', 'Dispatch', 'Notifications', 'Analytics'] },
  { cue: /\b(real ?estate|propert\w*|rentals?|listings?|tenants?)\b/i, features: ['Listings', 'Search', 'Maps', 'Messaging', 'Scheduling'] },
  { cue: /\b(social|communit\w*|forums?|networks?|feeds?|creators?)\b/i, features: ['Profiles', 'Feed', 'Chat', 'Notifications', 'Moderation'] },
];

export function suggestFeatures(idea: string): string[] {
  return FEATURE_RULES.find((r) => r.cue.test(idea))?.features ?? [];
}

export type Score = { value: number; label: string; hint: string };

// A specificity score, not a quality judgement: does the text give a reviewer enough to picture
// the build? Length, a recognisable category, a named audience, a concrete number, and a chosen
// build type each add signal. Capped 0–100.
export function scoreApplication(idea: string, buildType: string): Score {
  const text = idea.trim();
  if (text.length === 0) return { value: 0, label: 'Empty', hint: 'Describe what you want built.' };

  let v = 10; // any real description is a start
  v += Math.min(35, Math.round((text.length / 180) * 35)); // ~2 sentences maxes this out
  v += Math.min(18, detectTypes(text).length * 9); // a recognisable category (or two)
  if (/\b(for|users?|teams?|customers?|managers?|patients?|crews?|clients?|founders?|agenc\w+)\b/i.test(text)) v += 15; // a named audience
  if (/\d/.test(text)) v += 10; // a concrete number
  if (buildType) v += 12; // a chosen build type
  v = Math.min(100, v);

  const [label, hint] =
    v >= 85 ? ['Excellent', 'Specific enough for review.'] :
    v >= 65 ? ['Strong', 'A reviewer can picture this.'] :
    v >= 40 ? ['Good', 'Add who it is for to sharpen it.'] :
    ['Needs detail', 'Say what it does, and for whom.'];
  return { value: v, label, hint };
}

// The application journey (left column). The active node is derived from how far the idea has come,
// so the left column responds to the right one instead of decorating it.
export const JOURNEY = ['Idea', 'Requirements', 'AI analysis', 'Builder review', 'Kickoff'] as const;

// Mirrors the /apply gate: describe ≥ 40 chars AND a build type chosen (features/application/schema).
export const READY_MIN = 40;
export function isReady(idea: string, buildType: string): boolean {
  return idea.trim().length >= READY_MIN && buildType.length > 0;
}

export function stageIndex(idea: string, buildType: string, score: number): number {
  const len = idea.trim().length;
  if (len === 0) return 0; // Idea
  if (len < READY_MIN) return 1; // Requirements
  if (!buildType) return 2; // AI analysis
  if (score < 85) return 3; // Builder review
  return 4; // Kickoff
}

// The architecture a build of this shape implies. Fixed spine; the AI layer only appears when the
// idea actually calls for it, so the preview reacts to the input.
export function architecture(types: ProductType[]): string[] {
  const spine = ['Frontend', 'Backend', 'Database', 'Authentication', 'Storage', 'Deployment'];
  if (!types.includes('AI')) return spine;
  return [...spine.slice(0, 5), 'AI', 'Deployment'];
}
