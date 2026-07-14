// ─────────────────────────────────────────────────────────────────────────────
// Contrast gate.  Blueprint §8.1 (C-6): contrast is a TEST, not a claim.
//
// Reads the token files, resolves every declared foreground/background pair in
// BOTH themes down to its Tier-1 OKLCH value, computes the WCAG contrast ratio,
// fails the build on any pair below its threshold, and emits docs/contrast-table.md.
//
// Zero dependencies. OKLCH → OKLab → linear sRGB → relative luminance is exact
// (Björn Ottosson's matrices); the linear-light RGB feeds WCAG luminance directly.
// ─────────────────────────────────────────────────────────────────────────────
import { readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const read = (p) => readFileSync(join(root, p), 'utf8');

// ── Parse Tier-1 primitives:  name -> [L, C, H] ──────────────────────────────
function parsePrimitives(css) {
  const map = {};
  // Accepts both notations: oklch(0.145 0.006 75) and oklch(14.5% 0.006 75deg).
  const re = /--([\w-]+):\s*oklch\(\s*([\d.]+)(%?)\s+([\d.]+)\s+([\d.-]+)(?:deg)?\s*\)/g;
  let m;
  while ((m = re.exec(css))) {
    const L = m[3] === '%' ? parseFloat(m[2]) / 100 : parseFloat(m[2]);
    map[m[1]] = [L, parseFloat(m[4]), parseFloat(m[5])];
  }
  return map;
}

// ── Parse one semantic theme block:  token -> primitive name ─────────────────
function parseTheme(css, theme) {
  const re = new RegExp(`\\[data-theme=['"]${theme}['"]\\][^{]*\\{([^}]*)\\}`);
  const block = css.match(re);
  if (!block) throw new Error(`semantic theme block not found: ${theme}`);
  const map = {};
  const vr = /--([\w-]+):\s*var\(--([\w-]+)\)/g;
  let m;
  while ((m = vr.exec(block[1]))) map[m[1]] = m[2];
  return map;
}

// ── Parse hex tokens (THE MANIFEST palette): name -> relative luminance ───────
// The Design Constitution palette (manifest.css) is authored in hex. The light
// semantic tokens alias these, so the gate must resolve them. WCAG luminance is
// taken straight from sRGB — exact for hex, and simpler than the OKLCH path.
function parseHexTokens(css) {
  const map = {};
  const re = /--([\w-]+):\s*#([0-9a-fA-F]{6})(?:[0-9a-fA-F]{2})?/g;
  const lin = (c) => (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4);
  let m;
  while ((m = re.exec(css))) {
    const h = m[2];
    const r = lin(parseInt(h.slice(0, 2), 16) / 255);
    const g = lin(parseInt(h.slice(2, 4), 16) / 255);
    const b = lin(parseInt(h.slice(4, 6), 16) / 255);
    map[m[1]] = 0.2126 * r + 0.7152 * g + 0.0722 * b;
  }
  return map;
}

// ── OKLCH → relative luminance (linear-light Y) ──────────────────────────────
function luminance([L, C, H]) {
  const hr = (H * Math.PI) / 180;
  const a = C * Math.cos(hr);
  const b = C * Math.sin(hr);
  const l_ = L + 0.3963377774 * a + 0.2158037573 * b;
  const m_ = L - 0.1055613458 * a - 0.0638541728 * b;
  const s_ = L - 0.0894841775 * a - 1.291485548 * b;
  const l = l_ ** 3;
  const m = m_ ** 3;
  const s = s_ ** 3;
  const clamp = (x) => Math.min(1, Math.max(0, x));
  const R = clamp(4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s);
  const G = clamp(-1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s);
  const B = clamp(-0.0041960863 * l - 0.7034186147 * m + 1.707614701 * s);
  return 0.2126 * R + 0.7152 * G + 0.0722 * B;
}

function contrast(y1, y2) {
  const hi = Math.max(y1, y2);
  const lo = Math.min(y1, y2);
  return (hi + 0.05) / (lo + 0.05);
}

// ── The pairs the Blueprint cares about (§8.1, §10.3). ───────────────────────
// border-hairline (~1.3:1) is decorative-only and is deliberately NOT checked.
const PAIRS = [
  { fg: 'text-primary', bg: 'surface', min: 7.0, note: 'Body text (AAA)' },
  { fg: 'text-primary', bg: 'surface-raised', min: 7.0, note: 'Body on raised (AAA)' },
  { fg: 'text-secondary', bg: 'surface', min: 4.5, note: 'Secondary text (AA)' },
  { fg: 'text-muted', bg: 'surface', min: 4.5, note: 'Muted text (AA) — the C-6 correction' },
  { fg: 'accent', bg: 'surface', min: 4.5, note: 'Link/accent on surface (AA)' },
  { fg: 'accent', bg: 'surface-raised', min: 4.5, note: 'Link/accent on raised (AA)' },
  { fg: 'accent-contrast', bg: 'accent-bg', min: 4.5, note: 'Primary button label (AA)' },
  { fg: 'focus-ring', bg: 'surface', min: 3.0, note: 'Focus ring vs surface (1.4.11)' },
  { fg: 'focus-ring', bg: 'surface-raised', min: 3.0, note: 'Focus ring vs raised (1.4.11)' },
];

const primitives = parsePrimitives(read('styles/tokens/primitives.css'));
const hexTokens = parseHexTokens(read('styles/tokens/manifest.css'));
const semantic = read('styles/tokens/semantic.css');
const themes = { dark: parseTheme(semantic, 'dark'), light: parseTheme(semantic, 'light') };

// Unified primitive-name -> luminance. Dark aliases the OKLCH ramp; light aliases the
// hex Manifest palette. Returns null for an unknown name (an unresolved token -> throw).
const lumOf = (name) =>
  primitives[name] ? luminance(primitives[name]) : name in hexTokens ? hexTokens[name] : null;

const rows = [];
let failures = 0;

for (const theme of ['dark', 'light']) {
  const map = themes[theme];
  for (const { fg, bg, min, note } of PAIRS) {
    const fgPrim = map[fg];
    const bgPrim = map[bg];
    const fgLum = fgPrim == null ? null : lumOf(fgPrim);
    const bgLum = bgPrim == null ? null : lumOf(bgPrim);
    if (fgLum == null) throw new Error(`unresolved: ${theme} --${fg}`);
    if (bgLum == null) throw new Error(`unresolved: ${theme} --${bg}`);
    const ratio = contrast(fgLum, bgLum);
    const pass = ratio >= min;
    if (!pass) failures++;
    rows.push({ theme, fg, bg, ratio: ratio.toFixed(2), min: min.toFixed(1), pass, note });
  }
}

// ── Emit the generated, committed artifact. Never hand-edited. ───────────────
const lines = [
  '# Contrast table',
  '',
  '> GENERATED by `scripts/check-contrast.mjs` (`pnpm check:contrast`). Do not hand-edit.',
  '> Blueprint §8.1 (C-6): contrast is a test, not a claim.',
  '',
  '| Theme | Foreground | Background | Ratio | Min | Pass | Note |',
  '|-------|-----------|-----------|------:|----:|:----:|------|',
  ...rows.map(
    (r) =>
      `| ${r.theme} | \`--${r.fg}\` | \`--${r.bg}\` | ${r.ratio} | ${r.min} | ${r.pass ? '✅' : '❌'} | ${r.note} |`,
  ),
  '',
];
writeFileSync(join(root, 'docs/contrast-table.md'), lines.join('\n'));

for (const r of rows) {
  const tag = r.pass ? 'PASS' : 'FAIL';
  process.stdout.write(`${tag}  ${r.theme.padEnd(5)}  --${r.fg} on --${r.bg}: ${r.ratio} (min ${r.min})\n`);
}

if (failures > 0) {
  process.stderr.write(`\ncheck:contrast FAILED — ${failures} pair(s) below threshold.\n`);
  process.exit(1);
}
process.stdout.write(`\ncheck:contrast OK — ${rows.length} pairs, both themes.\n`);
