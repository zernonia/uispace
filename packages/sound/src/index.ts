// Sound for uispace components. One call, any framework:
//
//   import { createSound } from '@uispace/sound'
//   const sound = createSound({ pack: 'felt', volume: 0.5 })
//
// Only uispace components are heard. `data-sound="off"` on an element silences it and what it
// holds; `data-sound="success"` (any cue) gives it that sound instead.
import { packs, type Cue, type Pack, type PackName } from './packs'
import { render, room } from './synth'
import { watch } from './watch'

export { CUES, packs, type Cue, type Pack, type PackName, type Voice } from './packs'
export { render, room } from './synth'
export { isUispace } from './watch'

export interface SoundOptions {
  /** `felt` (default), `kalimba`, `soft`, or your own recipes over one of them. */
  pack?: PackName | Partial<Pack>
  /** 0 to 1. Default 0.5. */
  volume?: number
  muted?: boolean
  /** The part of the page to listen to. Default: all of it. */
  root?: Document | HTMLElement
  /** Called with every sound a component makes, muted or not. */
  onPlay?: (event: { cue: Cue; element: Element | null }) => void
}

const packOf = (p: SoundOptions['pack']): Pack => (typeof p === 'object' ? { ...packs.felt, ...p } : packs[p ?? 'felt'])

export function createSound(options: SoundOptions = {}) {
  let pack = packOf(options.pack)
  let volume = options.volume ?? 0.5
  let muted = options.muted ?? false
  let ctx: AudioContext | undefined
  let out: GainNode | undefined
  let into: AudioNode | undefined // where the pack's sounds go in: its room, or straight out
  let ticked = 0
  let note = 0
  let noted = 0

  // Browsers allow sound only after a press or a key, so the context starts with the first one.
  const start = () => {
    if (!ctx) {
      ctx = new AudioContext({ latencyHint: 'interactive' })
      out = ctx.createGain()
      out.gain.value = volume
      // Overlapping sounds are held back rather than clipped.
      const limit = ctx.createDynamicsCompressor()
      limit.threshold.value = -8
      limit.ratio.value = 12
      limit.attack.value = 0.002
      out.connect(limit).connect(ctx.destination)
    }
    return ctx.state === 'running' ? undefined : ctx.resume()
  }

  const play = (cue: Cue, { pitch = 1, element = null }: { pitch?: number; element?: Element | null } = {}) => {
    if (cue === 'tick') {
      const now = performance.now()
      if (now - ticked < 38) return
      ticked = now
    }
    options.onPlay?.({ cue, element })
    if (muted) return
    // A pack with a tune plays its next note; after a rest it starts again.
    if (pack.tune && (cue === 'tap' || cue === 'step' || cue === 'on' || cue === 'off')) {
      const now = performance.now()
      if (now - noted > 6000) note = 0
      noted = now
      pitch *= 2 ** (pack.tune[note++ % pack.tune.length] / 12)
    }
    // A hair of difference each time, so repeats don't sound like a machine.
    const at = pack.tune ? pitch : pitch * (1 + (Math.random() - 0.5) * 0.02)
    const go = () => render(ctx!, (into ??= pack.room ? room(ctx!, out!, pack.room) : out!), pack[cue], ctx!.currentTime + 0.002, at)
    const waiting = start()
    if (waiting) void waiting.then(go, () => {})
    else go()
  }

  const stop = typeof document === 'undefined' ? () => {} : watch(options.root ?? document, ({ cue, el, pitch }) => play(cue, { pitch, element: el }))

  return {
    /** Plays a cue by hand. */
    play: (cue: Cue, o?: { pitch?: number }) => play(cue, o),
    setPack(p: SoundOptions['pack']) {
      pack = packOf(p)
      if (into !== out) into?.disconnect()
      into = undefined
      note = 0
    },
    setVolume(v: number) {
      volume = Math.min(1, Math.max(0, v))
      if (ctx) out!.gain.setTargetAtTime(volume, ctx.currentTime, 0.01)
    },
    setMuted: (m: boolean) => void (muted = m),
    /** The node every sound goes through, once something has played: for a meter or a scope. */
    get output() { return out },
    destroy() {
      stop()
      void ctx?.close()
    },
  }
}
