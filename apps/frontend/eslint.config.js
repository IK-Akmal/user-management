import js from '@eslint/js'
import { defineConfig, globalIgnores } from 'eslint/config'
import reactHooks from 'eslint-plugin-react-hooks'
import reactRefresh from 'eslint-plugin-react-refresh'
import simpleImportSort from 'eslint-plugin-simple-import-sort'
import globals from 'globals'
import tseslint from 'typescript-eslint'

export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{js,ts,tsx}'],
    plugins: {
      'simple-import-sort': simpleImportSort,
    },
    rules: {
      'no-restricted-syntax': [
        'error',
        {
          selector:
            'FunctionDeclaration, FunctionExpression:not([parent.kind="constructor"]):not([parent.kind="get"]):not([parent.kind="set"])',
          message: 'Use arrow functions, including for React components.',
        },
      ],
      '@typescript-eslint/no-unused-vars': ['error', { enableAutofixRemoval: { imports: true } }],
      'no-nested-ternary': 'error',
      'no-duplicate-imports': 'error',
      '@typescript-eslint/consistent-type-imports': ['error', { fixStyle: 'inline-type-imports' }],
      'simple-import-sort/imports': [
        'error',
        {
          groups: [
            ['^react(?:-dom)?(?:/|$|\\u0000)'],
            ['^@?\\w'],
            ['^@/'],
            ['^\\.'],
            ['^\\u0000', '^.+\\.(?:css|scss|svg|png|jpe?g|webp|woff2?)$'],
          ],
        },
      ],
      'simple-import-sort/exports': 'error',
    },
    extends: [
      js.configs.recommended,
      tseslint.configs.recommended,
      reactHooks.configs.flat.recommended,
      reactRefresh.configs.vite,
    ],
    languageOptions: {
      globals: globals.browser,
    },
  },
])
