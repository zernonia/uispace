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
