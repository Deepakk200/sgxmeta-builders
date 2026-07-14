import { z } from 'zod';

// The application schema — shared by the /apply form (client-side `validate`, for UX) and the
// /api/apply route handler (server-side zod, for trust). Prompt 15 / E13 replaces the field set
// with the derived Field Manifest; for now the fields are declared here directly.

export const BUILD_TYPES = ['Website', 'Mobile app', 'SaaS', 'AI product', 'Automation', 'Internal tool', 'Enterprise'] as const;
export const AUDIENCES = ['Startup', 'Business', 'Creator', 'Agency', 'Enterprise'] as const;
export const EXISTS = ['Nothing yet', 'A spec or design', 'A working prototype', 'A live product'] as const;
export const SOURCES = ["I'm a Sagnex user", 'I was referred', 'Other'] as const;

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Form state — every field is a string (the segmented controls store the selected label).
export type ApplicationValues = {
  buildType: string;
  describe: string;
  productName: string;
  audience: string;
  whoUses: string;
  exists: string;
  links: string;
  source: string;
  referrer: string;
  name: string;
  email: string;
};

export type ApplicationErrors = Partial<Record<keyof ApplicationValues, string>>;

export const emptyApplication: ApplicationValues = {
  buildType: '',
  describe: '',
  productName: '',
  audience: '',
  whoUses: '',
  exists: '',
  links: '',
  source: '',
  referrer: '',
  name: '',
  email: '',
};

// Client validation (UX). Server trust is the zod schema below.
export function validate(v: ApplicationValues): ApplicationErrors {
  const e: ApplicationErrors = {};
  if (!v.buildType) e.buildType = 'Choose what you want built.';
  const d = v.describe.trim();
  if (d.length < 40) e.describe = 'Please give us at least 40 characters.';
  else if (d.length > 1000) e.describe = 'Please keep this under 1000 characters.';
  if (!v.audience) e.audience = 'Choose who it is for.';
  if (!v.whoUses.trim()) e.whoUses = 'Tell us who uses it.';
  if (!v.exists) e.exists = 'Choose what exists today.';
  if (!v.source) e.source = 'Let us know how you heard about Sagnex.';
  if (v.source === 'I was referred' && !v.referrer.trim()) e.referrer = "Add your referrer's name or email.";
  if (!v.name.trim()) e.name = 'Your name is required.';
  if (!v.email.trim()) e.email = 'Your email is required.';
  else if (!EMAIL_RE.test(v.email.trim())) e.email = 'Enter a valid email address.';
  return e;
}

// Server schema (route handler). Regex email keeps this stable across zod versions.
export const applicationSchema = z
  .object({
    buildType: z.enum(BUILD_TYPES),
    describe: z.string().trim().min(40).max(1000),
    productName: z.string().trim().max(120).optional(),
    audience: z.enum(AUDIENCES),
    whoUses: z.string().trim().min(1),
    exists: z.enum(EXISTS),
    links: z.string().trim().max(2000).optional(),
    source: z.enum(SOURCES),
    referrer: z.string().trim().optional(),
    name: z.string().trim().min(1),
    email: z.string().trim().regex(EMAIL_RE),
  })
  .refine((data) => data.source !== 'I was referred' || Boolean(data.referrer && data.referrer.trim()), {
    path: ['referrer'],
    message: "Add your referrer's name or email.",
  });
