// Shared by the charts: a "nice" axis maximum and evenly spaced ticks.
export function niceMax(max: number) {
  if (max <= 0) return 1
  const p = 10 ** Math.floor(Math.log10(max))
  return ([1, 2, 2.5, 5, 10].map((m) => m * p).find((m) => m >= max) ?? 10 * p)
}
export const ticks = (top: number, n = 4) => Array.from({ length: n + 1 }, (_, i) => (top / n) * (n - i))
export const formatter = (format?: Intl.NumberFormatOptions) => {
  const f = new Intl.NumberFormat(undefined, format ?? { maximumFractionDigits: 1 })
  return (v: number) => f.format(v)
}

/** A rounded range around [lo, hi] with about `n` steps. */
export function niceRange(lo: number, hi: number, n = 4) {
  if (!Number.isFinite(lo) || !Number.isFinite(hi)) [lo, hi] = [0, 1]
  if (!(hi > lo)) [lo, hi] = [lo - 1, lo + 1]
  const raw = (hi - lo) / n
  const p = 10 ** Math.floor(Math.log10(raw))
  const step = ([1, 2, 2.5, 5, 10].map((m) => m * p).find((m) => m >= raw) ?? 10 * p)
  const a = Math.floor(lo / step) * step
  const b = Math.ceil(hi / step) * step
  const ticks: number[] = []
  for (let t = b; t >= a - step / 2; t -= step) ticks.push(Math.round(t / step) * step)
  return { lo: a, hi: b, ticks, y: (v: number) => 100 - ((v - a) / (b - a || 1)) * 100 }
}
