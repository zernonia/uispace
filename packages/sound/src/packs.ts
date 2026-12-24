// The sounds, as recipes: a cue is a few short voices, made by the browser when it plays.

export type Cue = 'tap' | 'on' | 'off' | 'open' | 'close' | 'step' | 'tick' | 'success' | 'warning' | 'error' | 'info'

export const CUES: readonly Cue[] = ['tap', 'on', 'off', 'open', 'close', 'step', 'tick', 'success', 'warning', 'error', 'info']

export interface Voice {
  /** The wave; `noise`, a burst through a band around `f`; or `grain`, the same broken into
   *  specks, like paper moving. */
  w: 'sine' | 'triangle' | 'square' | 'noise' | 'grain'
  /** Pitch in Hz, and where it glides to. */
  f: number
  to?: number
  /** Seconds: when it starts, how long it rings, how long it takes to rise. */
  at?: number
  d: number
  a?: number
  /** Loudness, 0 to 1. */
  g: number
  /** How narrow the band of a noise is. Default 1.2. */
  q?: number
  /** What a struck thing rings with besides `f`: [ratio, loudness, length], each times the voice's own. */
  modes?: [number, number, number][]
  /** How far the pitch may stray each time it plays: 0.05 is 5% either way. */
  stray?: number
}

export type Pack = Record<Cue, Voice[]> & {
  /** How much of a small room is heard around the sounds, 0 to 1. */
  room?: number
  /** Semitones. Taps, steps and switches play the next note each time, so using the page plays a tune. */
  tune?: number[]
}

// Rounded and warm: sines with a quiet octave above, like a felt mallet.
const soft: Pack = {
  tap: [{ w: 'sine', f: 540, to: 400, d: 0.07, g: 0.5 }, { w: 'noise', f: 1800, d: 0.012, g: 0.25 }],
  on: [{ w: 'sine', f: 440, d: 0.08, g: 0.4 }, { w: 'sine', f: 660, at: 0.055, d: 0.13, g: 0.45 }],
  off: [{ w: 'sine', f: 587, d: 0.07, g: 0.4 }, { w: 'sine', f: 392, at: 0.055, d: 0.12, g: 0.42 }],
  open: [{ w: 'sine', f: 330, to: 494, d: 0.2, a: 0.02, g: 0.4 }, { w: 'sine', f: 988, at: 0.06, d: 0.18, a: 0.01, g: 0.12 }],
  close: [{ w: 'sine', f: 494, to: 311, d: 0.16, a: 0.012, g: 0.38 }],
  step: [{ w: 'sine', f: 620, to: 560, d: 0.055, g: 0.42 }, { w: 'sine', f: 1240, d: 0.03, g: 0.08 }],
  tick: [{ w: 'sine', f: 820, d: 0.024, g: 0.24 }],
  success: [{ w: 'sine', f: 523, d: 0.24, g: 0.34 }, { w: 'sine', f: 659, at: 0.08, d: 0.26, g: 0.34 }, { w: 'sine', f: 784, at: 0.16, d: 0.42, g: 0.38 }, { w: 'sine', f: 1568, at: 0.16, d: 0.3, g: 0.07 }],
  warning: [{ w: 'sine', f: 587, d: 0.16, g: 0.42 }, { w: 'sine', f: 494, at: 0.14, d: 0.28, g: 0.42 }],
  error: [{ w: 'triangle', f: 294, d: 0.14, g: 0.44 }, { w: 'triangle', f: 220, at: 0.12, d: 0.28, g: 0.48 }],
  info: [{ w: 'sine', f: 784, d: 0.34, g: 0.34 }, { w: 'sine', f: 1175, at: 0.07, d: 0.36, g: 0.22 }],
}

// ---- a kalimba: a steel tine over a wooden box, and a tune that you play by using the page.
const TINE: Voice['modes'] = [[2.005, 0.1, 0.6], [5.42, 0.2, 0.16], [6.31, 0.12, 0.12], [14.7, 0.05, 0.05]]
const pluck = (semi: number, g: number, at = 0, d = 0.34): Voice[] => {
  const f = 392 * 2 ** (semi / 12)
  g *= 0.8
  return [{ w: 'sine', f, at, d, a: 0.0015, g, modes: TINE, stray: 0.003 }, { w: 'noise', f: 340, at, d: 0.022, a: 0.001, g: g * 0.9, q: 1.6 }, { w: 'noise', f: 5200, at, d: 0.004, a: 0.0004, g: g * 0.3 }]
}
const kalimba: Pack = {
  tap: pluck(0, 0.42),
  on: [...pluck(0, 0.34, 0, 0.2), ...pluck(5, 0.4, 0.07)],
  off: [...pluck(0, 0.34, 0, 0.16), ...pluck(-5, 0.4, 0.07, 0.26)],
  open: [...pluck(0, 0.26, 0, 0.3), ...pluck(5, 0.28, 0.035, 0.32), ...pluck(10, 0.32, 0.07, 0.4)],
  close: [...pluck(10, 0.26, 0, 0.16), ...pluck(3, 0.28, 0.035, 0.18), ...pluck(-2, 0.36, 0.07, 0.28)],
  step: pluck(0, 0.36, 0, 0.24),
  tick: pluck(12, 0.17, 0, 0.05),
  success: [...pluck(-2, 0.26, 0, 0.4), ...pluck(5, 0.28, 0.06, 0.45), ...pluck(10, 0.28, 0.12, 0.5), ...pluck(15, 0.32, 0.24, 0.6), ...pluck(17, 0.2, 0.3, 0.6)],
  warning: [...pluck(8, 0.36, 0, 0.16), ...pluck(7, 0.42, 0.13, 0.36)],
  // Damped tines: the box more than the note.
  error: [...pluck(-9, 0.5, 0, 0.07), ...pluck(-10, 0.55, 0.12, 0.12), { w: 'noise', f: 190, at: 0.12, d: 0.07, a: 0.001, g: 0.9 }],
  info: [...pluck(12, 0.34, 0, 0.45), ...pluck(17, 0.24, 0.1, 0.5)],
  room: 0.2,
  tune: [0, 3, 7, 5, 10, 7, 12, 10, 5, 7, 3, 0, -2, 3, 5, 0],
}

// ---- a piano with felt over its strings, played low: two strings a hair apart, a soft thump, and
// next to nothing above the note.
const FELT: Voice['modes'] = [[1.0035, 0.55, 0.9], [2.001, 0.052, 0.5], [3.004, 0.018, 0.3], [4.01, 0.007, 0.2]]
const hammer = (semi: number, g: number, at = 0, d = 0.3): Voice[] => {
  const f = 262 * 2 ** (semi / 12)
  g *= 0.72
  return [{ w: 'sine', f, at, d, a: 0.007, g: g * 0.62, modes: FELT, stray: 0.001 }, { w: 'noise', f: 167, at, d: 0.035, a: 0.003, g: g * 0.16, q: 0.9 }, { w: 'grain', f: 1190, at, d: 0.02, a: 0.004, g: g * 0.024, q: 0.6 }]
}
const felt: Pack = {
  tap: hammer(0, 0.5, 0, 0.24),
  on: [...hammer(0, 0.32, 0, 0.16), ...hammer(7, 0.46, 0.075, 0.3)],
  off: [...hammer(7, 0.32, 0, 0.14), ...hammer(0, 0.46, 0.075, 0.24)],
  open: [...hammer(-5, 0.34, 0, 0.36), ...hammer(2, 0.32, 0.018, 0.36), ...hammer(9, 0.24, 0.04, 0.36)],
  close: [...hammer(2, 0.3, 0, 0.18), ...hammer(-5, 0.42, 0.03, 0.22)],
  step: hammer(0, 0.42, 0, 0.18),
  tick: hammer(12, 0.17, 0, 0.045),
  // Two chords, the second opening out: an amen, not a fanfare.
  success: [...hammer(-3, 0.3, 0, 0.3), ...hammer(5, 0.3, 0.008, 0.3), ...hammer(-5, 0.32, 0.17, 0.62), ...hammer(7, 0.32, 0.182, 0.62), ...hammer(14, 0.26, 0.2, 0.62)],
  warning: [...hammer(1, 0.44, 0, 0.18), ...hammer(0, 0.46, 0.15, 0.34)],
  // Not lower than this: a phone's speaker has to carry it.
  error: [...hammer(-4, 0.33, 0, 0.14), ...hammer(-3, 0.24, 0.006, 0.14), ...hammer(-7, 0.38, 0.14, 0.26), ...hammer(-6, 0.26, 0.146, 0.26)],
  info: [...hammer(9, 0.34, 0, 0.42), ...hammer(14, 0.26, 0.012, 0.42)],
  room: 0.16,
  tune: [0, 2, 7, 9, 7, 2, 4, 0, -5, 0, 2, 4, 9, 7, 4, 2],
}

export const packs = { felt, kalimba, soft }
export type PackName = keyof typeof packs
