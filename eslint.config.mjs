import eslint from '@eslint/js';
import globals from 'globals';
import tseslint from 'typescript-eslint';
import { defineConfig } from 'eslint/config';
import eslintConfigPrettier from 'eslint-config-prettier/flat';

export default defineConfig(
  {
    files: ['**/*.{js,ts}'],
    ignores: ['dist/**', 'node_modules/**'],
    extends: [eslint.configs.recommended, tseslint.configs.recommended],
    rules: {
      'no-unused-vars': 'off',
      'no-undef': 'off',
      'default-param-last': 'warn',
      'no-duplicate-imports': 'error',
      'prefer-const': 'warn',
      'no-console': 'warn',
      '@typescript-eslint/no-explicit-any': 'warn',
      '@typescript-eslint/no-unused-vars': [
        "error",
        {
          args: "all",
          argsIgnorePattern: "^_",
          caughtErrorsIgnorePattern: "^_",
        },
      ],
      eqeqeq: 'error',
    },
    languageOptions: {
      globals: {
        ...globals.node,
        isNull: "readonly",
      },
    },
  },
  eslintConfigPrettier,
);
