// @ts-check
import nextVitals from 'eslint-config-next/core-web-vitals';
import nextTs from 'eslint-config-next/typescript';
import prettierRecommended from 'eslint-plugin-prettier/recommended';
import { defineConfig, globalIgnores } from 'eslint/config';
import tseslint from 'typescript-eslint';

// Ported from eslint-config-pixel 1.5.0, which only supports ESLint 8 (legacy config).
export default defineConfig([
    globalIgnores(['.next/**', 'out/**', 'build/**', 'next-env.d.ts']),
    ...nextVitals,
    ...nextTs,
    {
        files: ['**/*.{ts,tsx}'],
        extends: [tseslint.configs.recommendedTypeChecked, tseslint.configs.strict],
        languageOptions: {
            parserOptions: {
                projectService: true,
                tsconfigRootDir: import.meta.dirname,
            },
        },
        rules: {
            '@typescript-eslint/no-unused-vars': 'error',
            '@typescript-eslint/no-explicit-any': 'error',
            '@typescript-eslint/consistent-type-imports': 'warn',
            '@typescript-eslint/no-misused-promises': [
                'error',
                { checksVoidReturn: { attributes: false } },
            ],
        },
    },
    {
        rules: {
            'no-unused-vars': 'off',
            'react/hook-use-state': 'warn',
            'react/self-closing-comp': ['warn', { component: true, html: true }],
            'react/function-component-definition': [
                'error',
                { namedComponents: 'arrow-function', unnamedComponents: 'arrow-function' },
            ],
            'react/react-in-jsx-scope': 'off',
            'no-restricted-imports': [
                'error',
                {
                    patterns: [
                        {
                            group: ['./*'],
                            message:
                                'Please use absolute imports instead. Take a look at the paths in tsconfig.json for available options.',
                        },
                    ],
                },
            ],
        },
    },
    prettierRecommended,
    {
        rules: {
            'prettier/prettier': ['error', { endOfLine: 'auto', quoteProps: 'consistent' }],
        },
    },
]);
