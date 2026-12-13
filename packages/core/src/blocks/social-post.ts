// A social post: the author, the text and an image, reactions, a link to copy, Follow, and the
// comment thread under it.
import { define } from '../define'
import type { Reaction } from '../components/reaction-bar'
import type { ThreadComment } from '../components/comment-thread'
export type { Reaction, ThreadComment }

type Options = { heading?: string; subheading?: string; author: string; avatar?: string; byline?: string; time: string; text: string; image?: string; reactions: Reaction[]; comments: ThreadComment[]; link?: string; onFollow?: (e: { following: boolean }) => void }

export function createSocialPost(options: Options) {
  return define(options, {
    props: ['heading', 'subheading', 'author', 'avatar', 'byline', 'time', 'text', 'image', 'reactions', 'comments', 'link'],
    defaults: { link: 'https://uispace.dev/p/42' },
    local: { following: false },
    reveal: 0.15,
    view: (p, l) => {
      const count = (c: ThreadComment[]): number => c.reduce((a, x) => a + 1 + count(x.replies ?? []), 0)
      return {
        heading: p.heading ?? '', subheading: p.subheading ?? '',
        author: p.author ?? '',
        avatar: p.avatar ?? '',
        initials: (p.author ?? '').split(/\s+/).map((w) => w[0]).join('').slice(0, 2),
        byline: p.byline ?? '',
        time: p.time ?? '',
        text: p.text ?? '',
        image: p.image ?? '',
        reactions: p.reactions ?? [],
        comments: p.comments ?? [],
        link: p.link ?? '',
        following: l.following,
        followLabel: l.following ? 'Following' : 'Follow',
        commentsText: `${count(p.comments ?? [])} comments`,
      }
    },
    actions: (ctx) => ({
      follow() {
        const following = !ctx.local().following
        ctx.update({ following })
        ctx.emit('follow', { following })
      },
    }),
  })
}
