import { GROUPS } from '@/schema.ts';
import { PALETTES } from '@/palettes.ts';
import { randomize } from '@/randomize.ts';
import { describe, expect, it } from 'vite-plus/test';
import { BASE, DEFAULT_PRESET, PRESETS, registerPresets, resolvePreset } from '@/presets.ts';
import type { GongoizerParams } from '@/types/gongoizer.d.ts';

const rows = GROUPS.flatMap((group) => group.rows);

function outOfRange(params: GongoizerParams): string[] {
	return rows
		.filter((def) => {
			const value = params[def.key];
			if (typeof value === 'string') {
				return !(value in PALETTES);
			}
			const [min, max] = 'options' in def ? [0, def.options.length - 1] : [def.min, def.max];
			return !(value >= min && value <= max);
		})
		.map((def) => `${def.key}: ${params[def.key]}`);
}

describe('presets', () => {
	it.each(Object.entries(PRESETS))('%s stays within the controls', (_name, params) => {
		expect(outOfRange(params)).toEqual([]);
	});

	it('should fall back to the default for unknown names', () => {
		expect(resolvePreset('not a preset')).toBe(DEFAULT_PRESET);
	});

	it('should fill registered presets from the base settings', () => {
		registerPresets({ custom: { speed: 0.2 } });
		expect(PRESETS.custom).toEqual({ ...BASE, speed: 0.2 });
	});
});

describe('randomize', () => {
	it.each(['random', 'variant'] as const)('%s stays within the controls', (mode) => {
		let params = { ...BASE };
		for (let i = 0; i < 500; i++) {
			params = randomize(params, mode);
			expect(outOfRange(params)).toEqual([]);
		}
	});

	it('should leave its input alone', () => {
		const params = { ...BASE };
		randomize(params);
		expect(params).toEqual(BASE);
	});
});
