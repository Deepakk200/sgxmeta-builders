// Spacing rhythm & radius (Blueprint §8.3).
// Tailwind's default spacing scale is already 4px-based and is kept as the base
// unit scale (a second definition would be a bug generator, §18.1). These are the
// SECTION rhythms and the radius scale the default does not express. The radius
// scale is the single source consumed by tailwind.config.ts. Section rhythms are
// consumed by the Section layout primitive in E07.

export const radius = {
  sm: 2,
  DEFAULT: 4,
  md: 6,
  full: 9999,
} as const;

// Section vertical rhythm, in px: [mobile, desktop]. Whitespace is the primary
// structural device on this site, so it is tokenised and reviewable, not improvised.
export const sectionRhythm = {
  tight: [64, 80],
  default: [96, 128],
  loose: [128, 192],
} as const;

export type SectionRhythm = keyof typeof sectionRhythm;
