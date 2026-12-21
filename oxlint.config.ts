import { defineConfig } from 'oxlint';

const COMPONENT_FILES = ['src/components/**'];

/**
 * API Extractor crashes when the root entry re-exports the barrels through
 * subpath imports, so it keeps relative paths.
 */
const ROOT_ENTRY_FILES = ['src/index.ts'];

/**
 * Components implement WAI-ARIA patterns by hand: custom roles on divs,
 * backdrop mouse dismissal mirrored by Escape, a native-checked role=switch,
 * roving-focus containers and intentional autofocus. These rules assume native
 * elements and conflict with that design.
 */
const ARIA_WIDGET_CONFLICTING_RULES = [
	'jsx-a11y/prefer-tag-over-role',
	'jsx-a11y/no-noninteractive-element-to-interactive-role',
	'jsx-a11y/click-events-have-key-events',
	'jsx-a11y/no-static-element-interactions',
	'jsx-a11y/no-noninteractive-element-interactions',
	'jsx-a11y/interactive-supports-focus',
	'jsx-a11y/role-has-required-aria-props',
	'jsx-a11y/no-autofocus',
];

/** The deprecated toast API (`ToastProvider`, `useToast`) stays published and is still implemented, exported and tested here. */
const DEPRECATED_TOAST_API_FILES = [
	'src/components/toast/**',
	'src/components/index.ts',
	'src/components/ssr.test.tsx',
];

export default defineConfig({
	extends: [
		{
			plugins: ['typescript', 'unicorn', 'oxc', 'promise'],
			categories: { correctness: 'error' },
			options: { typeAware: true, typeCheck: true },
			rules: {
				'no-await-in-loop': 'warn',
				'promise/param-names': 'error',
				'promise/no-return-in-finally': 'error',
				'promise/no-multiple-resolved': 'error',
				'promise/no-new-statics': 'error',
				'promise/valid-params': 'error',
				'promise/no-nesting': 'warn',
				'typescript/await-thenable': 'error',
				'typescript/no-floating-promises': 'error',
				'typescript/no-misused-promises': 'error',
				'typescript/no-unnecessary-type-assertion': 'error',
				'typescript/prefer-nullish-coalescing': 'error',
				'typescript/prefer-optional-chain': 'error',
				'typescript/switch-exhaustiveness-check': 'error',
				'typescript/only-throw-error': 'error',
				'typescript/return-await': 'error',
				'typescript/prefer-promise-reject-errors': 'error',
				'typescript/consistent-type-imports': 'error',
				'typescript/no-deprecated': 'warn',
			},
			overrides: [
				{
					files: ['**/*.{test,spec}.{ts,tsx,js,jsx}', '**/tests/**'],
					rules: { 'no-await-in-loop': 'off' },
				},
			],
		},
		{
			plugins: ['react', 'jsx-a11y'],
			rules: {
				'react/rules-of-hooks': 'error',
				'react/only-export-components': ['warn', { allowConstantExport: true }],
			},
			overrides: [
				{
					files: ['**/*.{test,spec}.{ts,tsx,js,jsx}', '**/tests/**'],
					rules: { 'react/only-export-components': 'off' },
				},
			],
		},
		{ plugins: ['vitest'] },
		{
			rules: {
				'no-restricted-imports': [
					'error',
					{
						patterns: [
							{
								group: ['./*', '../*'],
								message:
									'Use a subpath import (#folder/file.ts) instead of a relative path.',
							},
						],
					},
				],
			},
		},
	],
	ignorePatterns: [
		'**/node_modules/**',
		'**/dist/**',
		'**/build/**',
		'**/routeTree.gen.ts',
		'**/*.yml',
		'**/*.yaml',
		'**/*.md',
	],
	overrides: [
		{
			files: COMPONENT_FILES,
			rules: Object.fromEntries(
				ARIA_WIDGET_CONFLICTING_RULES.map((rule) => [rule, 'off'])
			),
		},
		{
			files: DEPRECATED_TOAST_API_FILES,
			rules: { 'typescript/no-deprecated': 'off' },
		},
		{
			files: ROOT_ENTRY_FILES,
			rules: { 'no-restricted-imports': 'off' },
		},
	],
});
