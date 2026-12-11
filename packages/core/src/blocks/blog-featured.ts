// The blog's front page: one featured post large, the next few beside it. Choosing a side post
// brings it to the front, cross-fading the cover.
import { define } from '../define'

export interface FeaturedPost { id: string; title: string; excerpt: string; category: string; date: string; minutes: number; author: string; hue?: number; /** A cover photo. */ image?: string; /** A photo of the author. */ avatar?: string }
type Options = { heading: string; subheading?: string; posts: FeaturedPost[]; onOpen?: (e: { id: string }) => void }

export function createBlogFeatured(options: Options) {
  return define(options, {
    props: ['heading', 'subheading', 'posts'],
    defaults: { subheading: '' },
    local: { lead: '' },
    reveal: 0.2,
    view: (p, l) => {
      const posts = (p.posts ?? []).map((x, i) => ({ ...x, i, hue: x.hue ?? (i * 70 + 250) % 360, read: `${x.minutes} min read`, initials: x.author.split(/\s+/).map((w) => w[0]).join('').slice(0, 2) }))
      const lead = posts.find((x) => x.id === l.lead) ?? posts[0]
      return { heading: p.heading ?? '', subheading: p.subheading ?? '', lead: lead ? [lead] : [], side: posts.filter((x) => x !== lead).slice(0, 4).map((x, i) => ({ ...x, i })) }
    },
    actions: (ctx) => ({
      feature(id: string) {
        ctx.update({ lead: id })
      },
      open(id: string) {
        ctx.emit('open', { id })
      },
    }),
  })
}
