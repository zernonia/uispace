import type { Voice } from './packs'

type Kind = 'noise' | 'grain' | 'room'
const buffers = /* @__PURE__ */ new WeakMap<BaseAudioContext, Partial<Record<Kind, AudioBuffer>>>()

/** A second of noise, of noise in specks, or a small room's echo: made once per context. */
const bufferOf = (ctx: BaseAudioContext, kind: Kind) => {
  let all = buffers.get(ctx)
  if (!all) buffers.set(ctx, (all = {}))
  return (all[kind] ??= (() => {
    const b = ctx.createBuffer(1, ctx.sampleRate * (kind === 'room' ? 0.28 : 1), ctx.sampleRate)
    const d = b.getChannelData(0)
    let speck = 1, left = 0
    for (let i = 0; i < d.length; i++) {
      if (kind === 'grain' && left-- <= 0) {
        // Specks of 0.3 to 2.5 ms: most faint, a few sharp.
        left = ctx.sampleRate * (0.0003 + Math.random() * 0.0022)
        speck = 0.12 + Math.random() ** 4 * 1.5
      }
      const fade = kind === 'room' ? Math.exp(-i / (ctx.sampleRate * 0.055)) : 1
      d[i] = (Math.random() * 2 - 1) * speck * fade
    }
    return b
  })())
}

/** The small room a pack is heard in: put between a pack's sounds and `out`. */
export function room(ctx: BaseAudioContext, out: AudioNode, amount: number): AudioNode {
  const into = ctx.createGain()
  into.connect(out)
  const echo = ctx.createConvolver()
  echo.buffer = bufferOf(ctx, 'room')
  const wet = ctx.createGain()
  wet.gain.value = amount
  into.connect(echo).connect(wet).connect(out)
  return into
}

/** Schedules a cue's voices on `out` from time `t`; `pitch` multiplies every frequency. */
export function render(ctx: BaseAudioContext, out: AudioNode, voices: Voice[], t: number, pitch = 1) {
  for (const whole of voices) {
    // The parts of one struck thing stray together, or it would fall out of tune with itself.
    const stray = 1 + (Math.random() * 2 - 1) * (whole.stray ?? 0)
    for (const [ratio, loud, long] of [[1, 1, 1], ...(whole.modes ?? [])]) one(ctx, out, { ...whole, f: whole.f * ratio, to: whole.to && whole.to * ratio, g: whole.g * loud, d: whole.d * long }, t, pitch * stray)
  }
}

function one(ctx: BaseAudioContext, out: AudioNode, v: Voice, t: number, pitch: number) {
  const start = t + (v.at ?? 0)
  const end = start + v.d
  const rise = Math.min(v.a ?? 0.003, v.d / 2)
  const gain = ctx.createGain()
  gain.gain.setValueAtTime(0, start)
  gain.gain.linearRampToValueAtTime(v.g, start + rise)
  // An exponential fall sounds struck; the last few ms go to true zero, so nothing clicks.
  gain.gain.exponentialRampToValueAtTime(v.g * 0.01, end)
  gain.gain.linearRampToValueAtTime(0, end + 0.004)
  gain.connect(out)
  let freq: AudioParam
  let source: AudioScheduledSourceNode
  if (v.w === 'noise' || v.w === 'grain') {
    const band = ctx.createBiquadFilter()
    band.type = 'bandpass'
    band.Q.value = v.q ?? 1.2
    freq = band.frequency
    const s = ctx.createBufferSource()
    s.buffer = bufferOf(ctx, v.w)
    s.loop = true
    s.connect(band).connect(gain)
    source = s
  } else {
    const o = ctx.createOscillator()
    o.type = v.w
    freq = o.frequency
    o.connect(gain)
    source = o
  }
  freq.setValueAtTime(v.f * pitch, start)
  if (v.to) freq.exponentialRampToValueAtTime(v.to * pitch, end)
  // Noise starts anywhere in its buffer, so no two bursts are alike.
  if (source instanceof AudioBufferSourceNode) source.start(start, Math.random())
  else source.start(start)
  source.stop(end + 0.01)
  source.onended = () => gain.disconnect()
}
