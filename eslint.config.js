export default [
  {
    files: ['**/*.ts'],
    ignores: ['node_modules', 'dist', 'config', 'jest.config.js'],
    languageOptions: {
      parser: await import('@typescript-eslint/parser'),
      parserOptions: {
        ecmaVersion: 6,
        project: './tsconfig.eslint.json'
      }
    },
    plugins: {
      '@typescript-eslint': await import('@typescript-eslint/eslint-plugin'),
      prettier: await import('eslint-plugin-prettier')
    },
    rules: {
      indent: ['error', 4],
      'prettier/prettier': 'error',
      'no-underscore-dangle': 'off'
    }
  }
];
