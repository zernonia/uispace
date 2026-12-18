// Velocity-aware springs, rendered by anime.js. UI SDK reads the gesture (release velocity
// in px/ms); anime.js runs the spring. The API keeps UI SDK's spring vocabulary.
import { animate, spring as animeSpring } from 'animejs'
import { tune } from './motion'

export interface SpringOptions {
  /** Period in seconds (UI SDK convention). */
  response?: number
  /** 1 = no bounce, below 1 bounces. */
  damping?: number
  /** Kept for API compatibility; anime.js decides when a spring has settled. */
  epsilon?: number
  /** Where to read --us-motion-scale and --us-motion-bounce (the element that moves). */
  el?: Element | null
}

export interface SpringRun {
  stop(): void
  done: Promise<void>
}

// UI SDK (response, damping ratio) → anime.js (stiffness, damping) for mass 1.
const toAnime = (response: number, ratio: number) => {
  const stiffness = (2 * Math.PI / response) ** 2
  return { stiffness, damping: 2 * ratio * Math.sqrt(stiffness) }
}

export function spring(
  from: number,
  to: number,
  velocity: number, // units per ms, e.g. from UI SDK's createVelocityTracker
  onUpdate: (value: number) => void,
  { response = 0.4, damping = 0.85, el }: SpringOptions = {},
): SpringRun {
  const { scale, bounce } = tune(el)
  response *= scale
  if (bounce !== undefined) damping = 1 - bounce
  let finish!: () => void
  const done = new Promise<void>((r) => (finish = r))
  const distance = to - from
  // Nothing to travel, or the user asked for less motion: land on the target now.
  const reduced = typeof matchMedia !== 'undefined' && matchMedia('(prefers-reduced-motion: reduce)').matches
  if (Math.abs(distance) < 0.0001 || reduced || response === 0) {
    onUpdate(to)
    finish()
    return { stop() {}, done }
  }
  // anime.js springs run 0→1 with velocity in progress per second.
  const ease = animeSpring({ ...toAnime(response, damping), mass: 1, velocity: (velocity * 1000) / distance })
  const state = { value: from }
  const run = animate(state, {
    value: to,
    ease,
    duration: ease.settlingDuration,
    onUpdate: () => onUpdate(state.value),
    onComplete: () => finish(),
  })
  return { stop: () => { run.cancel(); finish() }, done }
}

export const clamp = (v: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, v))
