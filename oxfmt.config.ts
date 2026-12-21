import { defineConfig } from 'oxfmt';
export default defineConfig({
	printWidth: 80,
	tabWidth: 2,
	useTabs: true,
	semi: true,
	singleQuote: true,
	quoteProps: 'as-needed',
	bracketSpacing: true,
	arrowParens: 'always',
	trailingComma: 'es5',
	htmlWhitespaceSensitivity: 'ignore',
	sortImports: {
		internalPattern: ['@/', '~/'],
		groups: [
			['side_effect', 'side_effect_style'],
			['builtin', 'external'],
			['internal', 'subpath', 'parent', 'sibling', 'index', 'style', 'unknown'],
		],
	},
	ignorePatterns: [
		'**/node_modules/**',
		'**/dist/**',
		'**/build/**',
		'**/routeTree.gen.ts',
		'**/*.yml',
		'**/*.yaml',
		'**/CHANGELOG.md',
		'**/*.md',
	],
});
