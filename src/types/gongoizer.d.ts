/** distances are in units of screen height (H), times in seconds */
export interface GongoizerParams {
	// birth edge
	/** wavy instead of straight new stripes */
	wobAmp: number;
	/** many small wiggles, or a few big swells */
	wobScale: number;
	/** how quickly the swells shift around */
	wobRate: number;

	// colour
	/** the base colour scheme */
	palette: string;
	/** the colour scheme the morph blends toward */
	palette2: string;
	/** mixes the two palettes */
	morph: number;
	/** colours slowly shift back and forth between the two palettes */
	morphRate: number;
	/** thinner, more frequent colour bands */
	palReps: number;
	/** rainbow stripes that travel with the flow */
	stripeHue: number;
	/** a rainbow sweep across the screen */
	hueSpreadX: number;
	/** a rainbow sweep down the screen */
	hueSpreadY: number;
	/** colours cycle around the wheel */
	hueSpeed: number;
	/** shifts every colour around the wheel */
	hueOffset: number;
	/** film or video grain */
	grain: number;

	// cutout
	/** which shape sits in the middle */
	cutout: number;
	/** stripes radiate from the shape, flow around it, or both */
	cutoutMode: number;
	/** how big the shape is */
	cutoutSize: number;
	/** wider or narrower shape */
	cutoutStretch: number;
	/** tilts the shape */
	cutoutRotate: number;
	/** moves the shape sideways */
	cutoutX: number;
	/** moves the shape up or down */
	cutoutY: number;
	/** softer shape edge */
	cutoutSoft: number;
	/** how far the rings travel before being swept away */
	cutoutPush: number;
	/** draws the shape filled, to line it up with a site cutout */
	cutoutShow: number;

	// effects (WJ-AVE5 digital effects + analog flavour)
	/** flat stepped bands - the AVE5 "paint" effect */
	posterize: number;
	/** chunky mosaic pixels */
	mosaic: number;
	/** choppy stepped motion; below ~15 it can just look like lag */
	strobe: number;
	/** inverts the colours */
	negative: number;
	/** analog colour bleed */
	chroma: number;
	/** CRT / VHS scanlines and jitter */
	scan: number;
	/** curved CRT glass */
	curve: number;
	/** darker corners */
	vignette: number;
	/** reflects the picture into symmetric patterns */
	mirror: number;
	/** outlines the bands: positive draws bright lines, negative draws dark ones */
	contour: number;
	/** heat shimmer */
	haze: number;
	/** neon glow hugging the bright stripes */
	glow: number;
	/** how far the glow spreads from the stripes */
	glowRadius: number;
	/** a big soft halo of light spilling out */
	bloom: number;
	/** only the brightest parts glow the higher you go */
	glowThreshold: number;
	/** makes the glow breathe in and out */
	glowPulse: number;
	/** how fast the glow breathes */
	glowPulseRate: number;
	/** soft focus */
	blur: number;
	/** echoes and afterimages of the frames before */
	trails: number;

	// engine
	/** lower is softer and faster, higher gives finer detail */
	simLines: number;
	/** slow motion or fast forward */
	timeScale: number;
	/** drops the resolution when frames run slow and raises it again when they recover */
	adaptive: number;

	// flow
	/** stripes scrolling across, rings expanding outward, or spirals draining into the centre */
	flowMode: number;
	/** which edge new stripes come from (straight mode only) */
	flowAngle: number;
	/** how fast everything moves */
	speed: number;
	/** stripe thickness: the distance between newly born stripes */
	stripePeriod: number;
	/** slants the stripes at the edge; winds radial modes into spiral arms */
	tilt: number;
	/** slides the whole pattern sideways */
	crossDrift: number;
	/** spins the radial modes round and round */
	swirl: number;
	/** size of the empty middle in radial modes */
	r0: number;

	// reactive (all scaled by `reactive`, 0 = off)
	/** master switch for everything below */
	reactive: number;
	/** drag to smear the stripes */
	stir: number;
	/** how wide an area the drag smears */
	stirRadius: number;
	/** stripes bend around the cursor: positive pushes them away, negative pulls them in */
	magnet: number;
	/** how wide an area the magnet reaches */
	magnetRadius: number;
	/** click to blow ripples and bubbles out of the cursor */
	burst: number;
	/** scroll to blow the whole flow around */
	wheel: number;
	/** moving the mouse makes everything wilder */
	energy: number;
	/** pulses with music: the level drives the flow, bass beats drop ripples and kick the hue */
	audio: number;

	// transition (laminar -> turbulent, measured downstream of the birth edge)
	/** some wobble even in the calm part */
	ampStart: number;
	/** how wild the turbulent part gets */
	ampEnd: number;
	/** where the calm part of the flow ends */
	ampFrom: number;
	/** where the turbulence is at full strength; nearer `ampFrom` means a more sudden change */
	ampTo: number;
	/** makes the split line wander about */
	splitVar: number;
	/** stretches the flow after the split, so the bands get thicker lower down */
	accel: number;
	/** the "/" lean the lower bands pick up */
	tiltGain: number;
	/** smears the bands sideways after the split; winds radial modes into spiral arms */
	shear: number;

	// turbulence
	/** stripes bunch up and spread out */
	longAmp: number;
	/** S-hooks and folds in the stripes */
	transAmp: number;
	/** small busy curls, or big lazy bends */
	noiseScale: number;
	/** elongated streaks, or rounder blobs */
	noiseStretch: number;
	/** calm and settled, or restless and churning */
	noiseRate: number;
	/** regular repeating waves rippling through the flow */
	waveAmp: number;
	/** how many waves fit across the screen */
	waveFreq: number;
	/** makes the waves travel sideways */
	waveDrift: number;
	/** makes the waves irregular and less mechanical */
	waveWarp: number;
	/** smooth rolling waves at 0, hooked sawtooth waves at 1 */
	waveSharp: number;
	/** long streaks with tapered tips */
	rowVar: number;
	/** thin, fine streaks, or wide ones */
	rowScale: number;
	/** softens and blurs the stripe shapes */
	diffuse: number;

	// variation
	/** the look keeps wandering instead of settling */
	vary: number;
	/** how quickly the look wanders */
	varyRate: number;
}

/** a palette as flat RGB triplets, ready for a LUT texture upload */
export type PaletteLut = Uint8Array;

/** [position 0..1, r, g, b] stop, eased between, wrapping from the last stop back to the first */
export type PaletteStop = readonly [number, number, number, number];

export interface PresetInfo {
	reactive: boolean;
	strobe: boolean;
	cutout: boolean;
	audio: boolean;
}

export type ParamKey = keyof GongoizerParams;

/** params whose value is a number (everything except the two palette names) */
export type NumericParamKey = Exclude<ParamKey, 'palette' | 'palette2'>;

/** a parameter edited with a numeric slider */
export interface NumberParamDef {
	key: NumericParamKey;
	label: string;
	min: number;
	max: number;
	step: number;
	/** the parameter's tooltip text */
	hint: string;
	/** limits "random" to sensible values (defaults to min..max) */
	randomRange?: readonly [number, number];
}

/** a parameter edited with a dropdown (value = index into options) */
export interface ListParamDef {
	key: NumericParamKey;
	label: string;
	options: readonly string[];
	hint: string;
}

/** a string-valued parameter edited with a dropdown (the two palette names) */
export interface StringParamDef {
	key: 'palette' | 'palette2';
	label: string;
	options: readonly string[];
	hint: string;
}

export type ParamDef = NumberParamDef | ListParamDef | StringParamDef;

export interface ParamGroup {
	name: string;
	rows: ParamDef[];
}

export type RandomizeMode = 'random' | 'variant';

export type AudioSource = 'mic' | 'desktop';

export interface AudioReactive {
	source: AudioSource;
	readonly ended: boolean;
	/** level/bass roughly 0..1, beat true on a bass onset */
	read: () => { level: number; bass: number; beat: boolean };
	stop: () => void;
}

export interface GLProgram {
	p: WebGLProgram;
	vsh: WebGLShader;
	fsh: WebGLShader;
	/** cached uniform locations by name (arrays lose their "[0]") */
	u: Record<string, WebGLUniformLocation | null>;
}

/** a texture + framebuffer pair of a given size */
export interface GLTarget {
	tex: WebGLTexture;
	fbo: WebGLFramebuffer;
	w: number;
	h: number;
}

export interface GongoizerShaderOptions {
	preset?: string;
	params?: Partial<GongoizerParams>;
	maxPixels?: number;
	seed?: number | null;
}
