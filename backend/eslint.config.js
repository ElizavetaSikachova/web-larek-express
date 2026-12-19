const airbnbBase = require('eslint-config-airbnb-base');
const parser = require('@typescript-eslint/parser');
const typescript = require('@typescript-eslint/eslint-plugin');

module.exports = [
  {
    ignores: ['**/@types/**', 'dist', 'node_modules'],
  },
  {
    files: ['src/**/*.ts'],
    languageOptions: {
      parser,
      parserOptions: {
        ecmaVersion: 'latest',
        sourceType: 'module',
      },
    },
    plugins: {
      '@typescript-eslint': typescript,
    },
    rules: {
      ...airbnbBase.rules,
      'no-undef': 'off',
      'no-unused-vars': 'off',
      'no-underscore-dangle': [
        'error',
        {
          allow: ['_id'],
          allowFunctionParams: true,
        },
      ],
      '@typescript-eslint/no-shadow': 'warn',
      '@typescript-eslint/no-unused-vars': [
        'error',
        {
          args: 'all',
          argsIgnorePattern: '^_',
          varsIgnorePattern: '^_',
          caughtErrorsIgnorePattern: '^_',
        },
      ],
    },
  },
];
