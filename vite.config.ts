import glsl from 'vite-plugin-glsl';
import oxfmtConfig from '@bergbok/oxfmt-config';
import { defineConfig } from 'vite-plus';

export default defineConfig({
	fmt: {
		...oxfmtConfig,
		ignorePatterns: ['LICENSE.md']
	},
	lint: {
		jsPlugins: [
			{ name: 'perfectionist', specifier: 'eslint-plugin-perfectionist' },
			{ name: 'vite-plus', specifier: 'vite-plus/oxlint-plugin' }
		],
		rules: {
			'perfectionist/sort-imports': [
				'error',
				{
					type: 'line-length',
					order: 'asc',
					fallbackSort: { type: 'alphabetical' },
					groups: [
						'side-effect-import',
						['default-import', 'wildcard-import'],
						'named-import',
						'type-import'
					],
					newlinesBetween: 0
				}
			],
			'vite-plus/prefer-vite-plus-imports': 'error'
		},
		options: { typeAware: true, typeCheck: true }
	},
	pack: {
		entry: ['src/index.ts', 'src/element.ts'],
		dts: true,
		fixedExtension: false,
		platform: 'browser',
		plugins: [glsl()],
		target: 'es2022'
	},
	resolve: { tsconfigPaths: true },
	staged: {
		'*': 'vp fmt --no-error-on-unmatched-pattern',
		'*.ts': 'vp lint --no-error-on-unmatched-pattern'
	},
	test: {
		include: ['tests/**/*.test.ts'],
		watch: false
	}
});
