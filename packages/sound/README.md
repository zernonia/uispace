# @uispace/sound

Sound for [uispace](https://uispace.dev) components. One call, any framework, no audio files: every sound is made by the browser as it plays.

```bash
pnpm add @uispace/sound
```

```ts
import { createSound } from '@uispace/sound'

const sound = createSound({ pack: 'felt', volume: 0.5 })
```

That is all. Nothing in your components changes: it reads what uispace components already say in the page (a switch turned on, a dialog opened, a toast arrived) and plays the cue for it. Anything that isn't a uispace component stays silent.

## Packs

- `felt` (default): a muted piano, low and dark. Presses play a slow tune.
- `kalimba`: metal tines over a wooden box, with a tune of its own.
- `soft`: round tones.

Or your own: `pack: { tap: [{ w: 'sine', f: 440, d: 0.08, g: 0.4 }] }` replaces one cue and keeps the rest of `felt`.

## In your markup

```html
<div data-sound="off">…</div>          <!-- silent, and everything in it -->
<button data-sound="success">Pay</button>  <!-- another cue for this one -->
```

Cues: `tap`, `on`, `off`, `open`, `close`, `step`, `tick`, `success`, `warning`, `error`, `info`.

## API

`createSound({ pack, volume, muted, root, onPlay })` returns `play(cue)`, `setPack(pack)`, `setVolume(0..1)`, `setMuted(boolean)`, `output` and `destroy()`.

Leave sound off until a person turns it on: pass `muted: true` and call `setMuted(false)` from a switch.

Docs and a live demo: https://uispace.dev/sound/

## Licence

MIT
