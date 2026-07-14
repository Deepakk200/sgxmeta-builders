import { uiSchema, type Ui } from './schema';

// TODO(content): every user-visible chrome string (§14.4, N-12). Intentionally EMPTY
// until copy is provided — no copy is invented. The UI binds to these keys today.
export const ui: Ui = uiSchema.parse({
  // Functional accessibility affordances (standard English, NOT marketing copy) so the a11y
  // layer is complete. Product/marketing strings below stay empty until copy is provided.
  skipToContent: 'Skip to content',
  openMenu: 'Open menu',
  closeMenu: 'Close menu',
  apply: '',
  readProgram: '',
  allQuestions: '',
  startOver: '',
  submit: '',
  submitting: '',
  draftRestored: '',
  noscript: '',
  errorGeneric: '',
});
