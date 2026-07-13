import { dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { FlatCompat } from '@eslint/eslintrc';
import boundaries from 'eslint-plugin-boundaries';
import jsxA11y from 'eslint-plugin-jsx-a11y';

const __dirname = dirname(fileURLToPath(import.meta.url));
const compat = new FlatCompat({ baseDirectory: __dirname });

// Route-literal ban (§3.4). / keeps the slash from closing the esquery regex.
const ROUTE_LITERAL =
  'Literal[value=/^\\u002F(program|apply|faq|privacy|terms)(\\u002F|$)/]';

const config = [
  { ignores: ['.next/**', 'node_modules/**', 'next-env.d.ts'] },

  ...compat.extends('next/core-web-vitals', 'next/typescript'),

  // jsx-a11y as ERROR (§10.8). next/core-web-vitals already registers the plugin,
  // so we only raise its full rule set to error; redefining the plugin is a config error.
  { rules: { ...jsxA11y.flatConfigs.strict.rules } },

  // Layered boundaries (§6, §18.3): downward only, no cross-feature imports.
  {
    plugins: { boundaries },
    settings: {
      'boundaries/include': [
        'app/**/*',
        'components/**/*',
        'features/**/*',
        'lib/**/*',
        'config/**/*',
        'content/**/*',
        'hooks/**/*',
        'providers/**/*',
      ],
      'boundaries/elements': [
        { type: 'ui', pattern: 'components/ui/*' },
        { type: 'components', pattern: 'components/*' },
        { type: 'features', pattern: 'features/*', capture: ['feature'] },
        { type: 'app', pattern: 'app/*' },
        { type: 'lib', pattern: 'lib/*' },
        { type: 'config', pattern: 'config/*' },
        { type: 'content', pattern: 'content/*' },
        {
          type: 'shared',
          pattern: '(hooks|providers|constants|types|animations|styles|icons)/*',
        },
      ],
    },
    rules: {
      'boundaries/element-types': [
        'error',
        {
          default: 'disallow',
          rules: [
            {
              from: 'app',
              allow: ['app', 'features', 'components', 'ui', 'lib', 'config', 'content', 'shared'],
            },
            {
              from: 'features',
              allow: [
                'components',
                'ui',
                'lib',
                'config',
                'content',
                'shared',
                ['features', { feature: '${from.feature}' }],
              ],
            },
            { from: 'components', allow: ['ui', 'lib', 'shared'] },
            { from: 'ui', allow: ['ui', 'shared'] },
            { from: 'lib', allow: ['lib', 'config', 'shared'] },
            { from: 'config', allow: ['config', 'shared'] },
            { from: 'content', allow: ['content', 'config', 'shared'] },
            { from: 'shared', allow: ['shared', 'lib', 'config'] },
          ],
        },
      ],
    },
  },

  // Import + syntax bans (§8.7, §12.6, §3.4)
  {
    rules: {
      'no-restricted-imports': [
        'error',
        {
          paths: [
            {
              name: 'framer-motion',
              message: 'Full framer-motion import banned. Use LazyMotion + m only (§8.7).',
            },
          ],
          patterns: [
            {
              group: ['lucide-react', 'lucide-react/*', '@/icons', '@/icons/index'],
              message: 'No Lucide barrel or icon re-export barrel; import custom marks directly (§12.6).',
            },
          ],
        },
      ],
      'no-restricted-syntax': [
        'error',
        { selector: ROUTE_LITERAL, message: 'Hardcoded route literal; routes live in config/routes.ts (§3.4).' },
      ],
      '@typescript-eslint/no-explicit-any': 'error',
      '@typescript-eslint/ban-ts-comment': 'error',
    },
  },

  // config/ is the ONE place route literals may appear (§3.4)
  {
    files: ['config/**/*.{ts,tsx}'],
    rules: { 'no-restricted-syntax': 'off' },
  },
];

export default config;