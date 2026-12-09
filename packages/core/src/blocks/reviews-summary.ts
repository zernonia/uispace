// A product's reviews: the average and a bar per star count that grow in, which filter the reviews
// below when chosen, and a “Helpful” count on each review.
import { define } from '../define'

export interface Review { id: string; author: string; rating: number; title: string; text: string; date: string; helpful?: number; verified?: boolean }
type Options = { heading?: string; reviews: Review[]; onHelpful?: (e: { id: string }) => void }

export function createReviewsSummary(options: Options) {
  return define(options, {
    props: ['heading', 'reviews'],
    defaults: { heading: 'Customer reviews' },
    local: { stars: 0, helped: [] as string[] },
    reveal: 0.2,
    view: (p, l) => {
      const all = p.reviews ?? []
      const avg = all.length ? all.reduce((s, r) => s + r.rating, 0) / all.length : 0
      const most = Math.max(1, ...[5, 4, 3, 2, 1].map((s) => all.filter((r) => r.rating === s).length))
      return {
        heading: p.heading ?? '', avg: avg.toFixed(1), fill: `${(avg / 5) * 100}%`, total: `${all.length} reviews`, starsLabel: `${avg.toFixed(1)} out of 5 stars`, filtered: l.stars > 0,
        bars: [5, 4, 3, 2, 1].map((s, i) => {
          const n = all.filter((r) => r.rating === s).length
          return { id: String(s), s, i, n, on: l.stars === s, pct: `${(n / most) * 100}%`, label: `${s} star${s > 1 ? 's' : ''}, ${n} review${n === 1 ? '' : 's'}` }
        }),
        reviews: all.filter((r) => !l.stars || r.rating === l.stars).map((r, i) => {
          const helped = l.helped.includes(r.id)
          return { ...r, i, helped, verified: !!r.verified, stars: `${(r.rating / 5) * 100}%`, starsLabel: `${r.rating} out of 5 stars`, count: `Helpful (${(r.helpful ?? 0) + (helped ? 1 : 0)})` }
        }),
      }
    },
    actions: (ctx) => ({
      filter(stars: number) {
        ctx.update({ stars: ctx.local().stars === stars ? 0 : stars })
      },
      helpful(id: string) {
        const h = ctx.local().helped
        if (h.includes(id)) return
        ctx.update({ helped: [...h, id] })
        ctx.emit('helpful', { id })
      },
    }),
  })
}
