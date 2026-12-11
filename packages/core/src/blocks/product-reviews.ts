// Product reviews: the rating summary (pick a star row to filter) beside the reviews themselves.
import { define } from '../define'

export interface ReviewItem { id: string; name: string; rating: number; title: string; text: string; date: string; avatar?: string }
type Options = { heading?: string; subheading?: string; reviews: ReviewItem[]; onFilter?: (e: { stars: number | null }) => void }

export function createProductReviews(options: Options) {
  return define(options, {
    props: ['heading', 'subheading', 'reviews'],
    local: { stars: null as number | null },
    reveal: 0.15,
    view: (p, l) => {
      const all = p.reviews ?? []
      const counts = [5, 4, 3, 2, 1].map((s) => all.filter((r) => Math.round(r.rating) === s).length)
      const shown = (l.stars ? all.filter((r) => Math.round(r.rating) === l.stars) : all).map((r) => ({
        ...r,
        avatar: r.avatar ?? '',
        initials: r.name.split(/\s+/).map((w) => w[0]).join('').slice(0, 2),
        stars: '★★★★★'.slice(0, Math.round(r.rating)) + '☆☆☆☆☆'.slice(0, 5 - Math.round(r.rating)),
        starsLabel: `${r.rating} out of 5`,
      }))
      return { heading: p.heading ?? '', subheading: p.subheading ?? '', counts, shown, filterText: l.stars ? `Showing ${shown.length} ${l.stars}-star reviews` : `Showing all ${all.length} reviews`, empty: !shown.length }
    },
    actions: (ctx) => ({
      filter(stars: number | null) {
        ctx.update({ stars })
        ctx.emit('filter', { stars })
      },
    }),
  })
}
