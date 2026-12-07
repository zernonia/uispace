// Values that chase targets every animation frame (exponential ease, frame-rate
// independent). Pointer-driven effects use it: moving the pointer only moves the target,
// so motion stays continuous however often pointer events arrive. The loop runs only
// while something is still moving.

export interface Follower<K extends string> {
  set(targets: Partial<Record<K, number>>): void
  /** Jump without easing. */
  snap(values: Partial<Record<K, number>>): void
  get(key: K): number
  stop(): void
}

export function follow<K extends string>(
  initial: Record<K, number>,
  apply: (values: Record<K, number>) => void,
  /** Time constant in ms: ~63% of the way in this long. */
  tau = 90,
): Follower<K> {
  const value = { ...initial }
  const target = { ...initial }
  let frame = 0
  let last = 0
  const tick = (now: number) => {
    const dt = Math.min(64, now - (last || now - 16))
    last = now
    const k = 1 - Math.exp(-dt / tau)
    let moving = false
    for (const key in value) {
      const d = target[key] - value[key]
      if (Math.abs(d) < 0.0005) value[key] = target[key]
      else (value[key] += d * k), (moving = true)
    }
    apply(value)
    frame = moving ? requestAnimationFrame(tick) : 0
    if (!frame) last = 0
  }
  return {
    set(next) {
      Object.assign(target, next)
      if (!frame) frame = requestAnimationFrame(tick)
    },
    snap(next) {
      Object.assign(target, next)
      Object.assign(value, next)
      apply(value)
    },
    get: (key) => value[key],
    stop() {
      cancelAnimationFrame(frame)
      frame = 0
    },
  }
}
