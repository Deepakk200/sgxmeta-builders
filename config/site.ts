// Site identity (Blueprint §3.4). Configurable business data lives here, sourced from
// the environment — nothing is hardcoded product copy. The name is the project name
// from the Blueprint; the URL and support email are owner-provided via env.
export const site = {
  name: 'SGXMeta Builder Program',
  url: process.env.NEXT_PUBLIC_SITE_URL ?? 'http://localhost:3000',
  supportEmail: process.env.NEXT_PUBLIC_SUPPORT_EMAIL ?? '',
  // Social profiles are owner-provided; none are invented. Populate when known.
  socials: {} as Readonly<Record<string, string>>,
} as const;
