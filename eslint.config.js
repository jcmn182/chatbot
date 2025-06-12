const tsParser = await import('@typescript-eslint/parser');
const tsPlugin = await import('@typescript-eslint/eslint-plugin');
const prettierPlugin = await import('eslint-plugin-prettier');
const importPlugin = await import('eslint-plugin-import');

export default [
    {
        files: ['**/*.ts', '**/*.tsx'],
        ignores: ['node_modules', 'dist'],
        languageOptions: {
            parser: tsParser.default,
            parserOptions: {
                ecmaVersion: 2020,
                sourceType: 'module',
                project: './tsconfig.eslint.json',
            },
        },
        plugins: {
            '@typescript-eslint': tsPlugin.default,
            prettier: prettierPlugin.default ?? prettierPlugin,
            import: importPlugin.default ?? importPlugin,
        },
        rules: {
            'no-console': 'warn',
            'no-unused-vars': 'off',
            '@typescript-eslint/no-unused-vars': ['error'],
            'import/order': [
                'error',
                {
                    groups: [
                        ['builtin', 'external'],
                        'internal',
                        ['parent', 'sibling', 'index'],
                    ],
                    'newlines-between': 'always',
                },
            ],
            'import/prefer-default-export': 'off',
            'import/no-extraneous-dependencies': [
                'error',
                { devDependencies: true },
            ],
            indent: ['error', 4],
            'prettier/prettier': 'error',
            'no-underscore-dangle': 'off',
        },
    },
];
