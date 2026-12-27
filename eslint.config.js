import { defineConfig, globalIgnores } from 'eslint/config';
import js from '@eslint/js';
import tseslint from 'typescript-eslint';
import globals from 'globals';
import reactHooks from 'eslint-plugin-react-hooks';
import reactRefresh from 'eslint-plugin-react-refresh';

export default defineConfig([
  // Never lint these
  globalIgnores([
    '**/dist/**',
    '**/coverage/**',
    '**/generated/**', // Prisma client output
    'challenges/**', // vulnerable on purpose
  ]),

  // Baseline for all TypeScript
  {
    files: ['**/*.{ts,tsx}'],
    extends: [js.configs.recommended, tseslint.configs.recommendedTypeChecked],
    languageOptions: {
      parserOptions: {
        projectService: true, // turn typescript linting
        tsconfigRootDir: import.meta.dirname, // start from current dir
      },
    },
    rules: {
      '@typescript-eslint/consistent-type-imports': 'error', //  "import type" standard, fixes it automatically on commit
      'no-restricted-properties': [
        'error',
        {
          property: '$queryRawUnsafe', // SQL Injection defense while developing
          message: 'Use $queryRaw with a tagged template, so values become parameters.',
        },
      ],
    },
  },

  // React app only
  {
    files: ['apps/web/**/*.{ts,tsx}'],
    extends: [reactHooks.configs.flat.recommended, reactRefresh.configs.vite],
    rules: {
      'no-restricted-imports': [
        'error',
        {
          patterns: [
            {
              group: ['@flagforge/db', '@prisma/*'],
              message: 'The browser must never import database code.',
            },
          ],
        },
      ],
    },
  },

  // Root config files (eslint.config.js, commitlint.config.js)
  {
    files: ['*.js'],
    extends: [js.configs.recommended, tseslint.configs.disableTypeChecked], // turn typed rules off for these files
    languageOptions: { globals: globals.node }, // run in Node
  },
]);
