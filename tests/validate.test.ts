import { describe, expect, it } from 'vite-plus/test';
import { fitParam, fitPreset, formatParam, parsePreset } from '@/validate.ts';

describe('fitParam', () => {
	it('should clamp and snap numbers to their control', () => {
		expect(fitParam('speed', 99)).toBe(0.3);
		expect(fitParam('flowMode', 1.2)).toBe(1);
	});

	it('should reject what it cannot use', () => {
		expect(fitParam('speed', Number.NaN)).toBeUndefined();
		expect(fitParam('speed', '0.1')).toBeUndefined();
		expect(fitParam('palette', 'not a palette')).toBeUndefined();
		expect(fitParam('palette', 'toString')).toBeUndefined();
		expect(fitParam('toString', 1)).toBeUndefined();
	});
});

describe('parsePreset', () => {
	it('should fit known settings and drop unknown ones', () => {
		expect(parsePreset('{"speed":99,"palette":"violet","nope":1}')).toEqual({ speed: 0.3, palette: 'violet' });
	});

	it.each(['', 'nope', 'null', '[]', '{}', '{"nope":1}', '{"speed":"fast"}', '{"speed":0.1,"palette":"nope"}'])(
		'should reject %j',
		(text) => {
			expect(parsePreset(text)).toBeNull();
		}
	);
});

it('should keep a formatted parameter readable', () => {
	expect(formatParam('speed', 0.1 + 0.2)).toBe('0.3');
	expect(fitPreset({ speed: 99, palette: 'violet' })).toEqual({ speed: 0.3, palette: 'violet' });
});
