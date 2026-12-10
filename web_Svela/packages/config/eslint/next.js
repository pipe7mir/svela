import path from 'node:path';
import { fileURLToPath } from 'node:url';

import { FlatCompat } from '@eslint/eslintrc';
import jsxA11y from 'eslint-plugin-jsx-a11y';
import tailwindcssPlugin from 'eslint-plugin-tailwindcss';
import globals from 'globals';
import tseslint from 'typescript-eslint';

import baseConfig from './base.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const compat = new FlatCompat({ baseDirectory: __dirname });

export default tseslint.config(
  ...baseConfig,
  ...compat.extends('next/core-web-vitals'),
  {
    languageOptions: {
      parser: tseslint.parser,
      globals: {
        ...globals.browser,
        ...globals.node,
      },
    },
    plugins: {
      tailwindcss: tailwindcssPlugin,
    },
    settings: {
      react: {
        version: 'detect',
      },
    },
    rules: {
      ...jsxA11y.flatConfigs.recommended.rules,
      'react/no-multi-comp': 'error',
      'react/jsx-max-depth': ['error', { max: 3 }],
      'tailwindcss/no-custom-classname': 'off',
    },
  },
);
