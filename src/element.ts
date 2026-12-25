import { GongoizerShader } from '@/engine.ts';
import { BASE, DEFAULT_PRESET, PRESETS, resolvePreset } from '@/presets.ts';
import type { GongoizerParams } from '@/types/gongoizer.d.ts';

const STYLE = `
:host([hidden]) { display: none; }
:host { display: block; overflow: hidden; position: relative; }
canvas, img { display: block; height: 100%; inset: 0; object-fit: cover; position: absolute; width: 100%; }
`;

const REDUCED_MOTION_SCALE = 0.3;

/**
 * `<gongoizer-background preset="..." params='{"speed":0.1}' fallback="still.jpg">`
 *
 * `preset` and `params` can change at any time and crossfade to the new look.
 */
export class GongoizerBackgroundElement extends HTMLElement {
	public static readonly observedAttributes = ['preset', 'params'];

	/** the running engine, or null while disconnected or showing the fallback */
	public shader: GongoizerShader | null = null;

	public connectedCallback(): void {
		const root = this.shadowRoot ?? this.attachShadow({ mode: 'open' });
		const style = document.createElement('style');
		style.textContent = STYLE;
		const canvas = document.createElement('canvas');
		root.replaceChildren(style, canvas);
		try {
			const shader = new GongoizerShader(canvas, { params: this.look() });
			this.shader = shader;
			// shader problems only show up once compiling finishes
			shader.onError = (error): void => this.fail(error);
			shader.attachInput();
			shader.start();
		} catch (error) {
			this.fail(error);
		}
	}

	public disconnectedCallback(): void {
		this.shader?.destroy();
		this.shader = null;
	}

	public attributeChangedCallback(_name: string, before: string | null, after: string | null): void {
		if (before !== after) {
			this.shader?.switchTo(this.look());
		}
	}

	private look(): GongoizerParams {
		const preset = PRESETS[resolvePreset(this.getAttribute('preset') ?? DEFAULT_PRESET)] ?? PRESETS[DEFAULT_PRESET];
		const look = { ...BASE, ...preset, ...this.readParams() };
		if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
			look.timeScale *= REDUCED_MOTION_SCALE;
		}
		return look;
	}

	private readParams(): Partial<GongoizerParams> {
		const text = this.getAttribute('params');
		if (!text) {
			return {};
		}
		try {
			return JSON.parse(text) as Partial<GongoizerParams>;
		} catch (error) {
			console.warn('gongoizer-background: params is not valid JSON', error);
			return {};
		}
	}

	private fail(error: unknown): void {
		console.warn('gongoizer-background: falling back to the still image', error);
		this.shader?.destroy();
		this.shader = null;
		this.shadowRoot?.querySelector('canvas')?.remove();
		const src = this.getAttribute('fallback');
		if (src) {
			const image = document.createElement('img');
			image.src = src;
			image.alt = '';
			this.shadowRoot?.append(image);
		}
	}
}

if (!customElements.get('gongoizer-background')) {
	customElements.define('gongoizer-background', GongoizerBackgroundElement);
}

declare global {
	interface HTMLElementTagNameMap {
		'gongoizer-background': GongoizerBackgroundElement;
	}
}
