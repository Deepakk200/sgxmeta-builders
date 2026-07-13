sgxmeta-builders/
├── app/                            # Routing only. Every page.tsx under ~40 lines.
│   ├── layout.tsx  page.tsx  loading.tsx  error.tsx  not-found.tsx  global-error.tsx
│   ├── sitemap.ts  robots.ts  manifest.ts  opengraph-image.tsx
│   ├── program/page.tsx
│   ├── program/[cohort]/page.tsx   # reserved now, built in v1.1 (N-11)
│   ├── apply/{page.tsx, actions.ts, submitted/page.tsx}
│   ├── faq/  privacy/  terms/
│   └── api/otp/route.ts
│
├── components/
│   ├── ui/            # shadcn lands here, stripped and re-skinned on entry
│   ├── layout/  navigation/  typography/  form/  feedback/  seo/
│
├── features/          # Vertical slices. Deleting a feature is `rm -rf`.
│   ├── application/   # fields.ts ← THE MANIFEST · schema.ts (derived) · components/
│   ├── program/  faq/  timeline/
│
├── content/           # MDX for prose, TS for structure. Zod-validated at build.
│   ├── home.ts  timeline.ts  propositions.ts          ← structured
│   ├── program/*.mdx  faq/*.mdx  legal/{terms,privacy}.mdx   ← prose (C-10)
│   ├── ui.ts                                          ← EVERY user-visible string (N-12)
│   └── schema.ts
│
├── config/
│   ├── routes.ts      # THE ROUTE REGISTRY — the highest-value file in the repo
│   ├── program.ts     # THE PHASE MACHINE — the second-highest (C-1)
│   ├── site.ts  seo.ts
│
├── lib/
│   ├── content/       # loaders — the CMS seam
│   ├── program/       # getProgramPhase() — pure, unit-tested at every boundary
│   ├── validation/    # schema derivation from the manifest
│   ├── eligibility/   # SGXMeta user lookup — `import 'server-only'`. ONE file.
│   ├── applications/  # durable append + async delivery + retry (C-4)
│   ├── email/  ratelimit/  analytics/  observability/  seo/  utils/
│
├── hooks/  providers/  animations/  styles/  types/  constants/
├── icons/             # CUSTOM MARKS ONLY. No Lucide re-export barrel. (N-10)
├── public/fonts/      # self-hosted, subset, variable
├── e2e/  docs/        # docs/architecture.md == this file. ADRs alongside.
└── CODEOWNERS         # content/legal/** requires a legal reviewer
