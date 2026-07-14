// The frozen z-index scale (Blueprint §8.3). Six steps, named by role (SC-7).
// `z-index: 9999` never appears in this codebase. A seventh step needs an ADR.
export const zIndex = {
  base: 0,
  dropdown: 10,
  sticky: 20,
  overlay: 30,
  modal: 40,
  toast: 50,
} as const;

export type ZIndex = keyof typeof zIndex;
