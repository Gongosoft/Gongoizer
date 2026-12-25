A WebGL2 simulation of the internal feedback loop of a Panasonic WJ-AVE5 video mixer: the mixer fed back into itself with no source input. A low-resolution phase field is advected on the GPU like a fluid, then coloured through a palette at full display resolution so stripe edges stay sharp.

The engine behind [gongo.tv/gongoizer](https://gongo.tv/gongoizer).  
Settings are explained in the [documentation](https://docs.gongo.tv/gongoizer).

##

## Installation

```bash
vp add gongoizer
npm add gongoizer
pnpm add gongoizer
yarn add gongoizer
```

## As an element

```html
<script type="module">
	import 'gongoizer/element';
</script>

<gongoizer-background
	preset="Prism"
	params='{"speed":0.1}'
	fallback="still.jpg"
	style="position: fixed; inset: 0; z-index: -1">
</gongoizer-background>
```

| Attribute  | Description                                                     |
| ---------- | --------------------------------------------------------------- |
| `preset`   | A preset name; `presetKeys()` lists them.                       |
| `params`   | JSON of settings applied on top of the preset.                  |
| `fallback` | Image shown if WebGL2 or float render targets aren't available. |

The element's `shader` property is the running `GongoizerShader`. With `prefers-reduced-motion` it runs at 0.3× speed. `gongoizer/element` needs a DOM.

## As a class

```typescript
import { GongoizerShader, PRESETS, randomize } from 'gongoizer';

// size the canvas with CSS; the shader sets its resolution
const shader = new GongoizerShader(document.querySelector('canvas')!, { preset: 'Prism' });
shader.onError = console.error;
shader.attachInput(); // pointer, click and wheel, for reactive presets
shader.start();

shader.setParams({ speed: 0.1 }); // immediate
shader.switchTo(PRESETS['Goopy']!); // crossfade
shader.switchTo(randomize(shader.params));

shader.destroy();
```

The constructor throws if WebGL2 or float render targets aren't available.  
For audio-reactive looks, pass a stream you've asked for:

```typescript
await shader.enableAudio(await navigator.mediaDevices.getUserMedia({ audio: true }));
shader.setParams({ reactive: 1, audio: 1 });
```

The `GongoizerParams` type describes every setting, and `GROUPS` has the labels, ranges and hints for building a control panel.

## Development

```bash
vp install
vp check
vp test
vp pack
```
