// A ratings summary: the average with partly filled stars, and a bar per star count that grows
// in; choosing a bar filters by it.
import { define } from '../define'

type Options = { counts: number[]; label?: string; onFilter?: (e: { stars: number | null }) => void }

export function createRatingSummary(options: Options) {
  return define(options, {
    props: ['counts', 'label'],
    defaults: { label: 'reviews' },
    local: { stars: null as number | null },
    reveal: 0.3,
    view: (p, l) => {
      // counts[0] is five stars, counts[4] one star.
      const counts = [0, 1, 2, 3, 4].map((i) => p.counts?.[i] ?? 0)
      const total = counts.reduce((a, b) => a + b, 0)
      const avg = total ? counts.reduce((a, c, i) => a + c * (5 - i), 0) / total : 0
      const max = Math.max(1, ...counts)
      return {
        average: avg.toFixed(1),
        stars: [0, 1, 2, 3, 4].map((i) => ({ id: `s${i}`, fill: `${Math.round(Math.max(0, Math.min(1, avg - i)) * 100)}%` })),
        total: `${new Intl.NumberFormat().format(total)} ${p.label ?? 'reviews'}`,
        aria: `${avg.toFixed(1)} out of 5`,
        rows: counts.map((c, i) => ({ stars: 5 - i, label: `${5 - i} star`, count: new Intl.NumberFormat().format(c), pct: `${Math.round((c / max) * 100)}%`, share: total ? `${Math.round((c / total) * 100)}%` : '0%', on: l.stars === 5 - i, i })),
      }
    },
    actions: ({ local, update, emit }) => ({
      filter(stars: number) {
        const next = local().stars === stars ? null : stars
        update({ stars: next })
        emit('filter', { stars: next })
      },
    }),
  })
}
