import eslint from '@eslint/js';
import tseslint from 'typescript-eslint';
import obsidianmd from 'eslint-plugin-obsidianmd';
import globals from 'globals';
import eslintConfigPrettier from 'eslint-config-prettier';
import { defineConfig } from 'eslint/config';

export default defineConfig([
	{
		ignores: [
			'**/.*/**',
			'node_modules/**',
			'dist/**',
			'LICENSE',
			'*.md',
			'*.css',
			'esbuild.config.mjs',
			'eslint.config.mts',
			'version-bump.mjs',
			'versions.json',
			'main.js',
			'package.json',
			'package-lock.json',
			'tsconfig.json',
		],
	},
	...obsidianmd.configs.recommended,
	{
		files: ['**/*.ts', '**/*.mts', '**/*.cts', '**/*.tsx'],
		extends: [eslint.configs.recommended, ...tseslint.configs.strictTypeChecked],
		languageOptions: {
			globals: {
				...globals.browser,
				...globals.node,
			},
			parserOptions: {
				projectService: true,
				tsconfigRootDir: import.meta.dirname,
			},
		},
		rules: {
			'@typescript-eslint/restrict-template-expressions': [
				'error',
				{
					allowNumber: true,
				},
			],
		},
	},
	eslintConfigPrettier,
]);
