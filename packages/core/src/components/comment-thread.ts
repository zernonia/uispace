// A comment thread: likes that pop, and replies that unfold under their comment.
import { define } from '../define'

export interface ThreadComment { id: string; author: string; text: string; time: string; likes?: number; replies?: ThreadComment[]; /** A photo of the author. */ avatar?: string }
type Options = { comments: ThreadComment[]; onLike?: (e: { id: string; liked: boolean }) => void }

const initials = (name: string) => name.split(/\s+/).map((w) => w[0]).join('').slice(0, 2).toUpperCase()

export function createCommentThread(options: Options) {
  return define(options, {
    props: ['comments'],
    local: { open: [] as string[], liked: [] as string[] },
    view: (p, l) => {
      const one = (c: ThreadComment, i: number) => {
        const liked = l.liked.includes(c.id)
        return { id: c.id, author: c.author, avatar: c.avatar ?? '', text: c.text, time: c.time, i, initials: initials(c.author), hue: `${(c.author.length * 47) % 360}`, liked, likes: (c.likes ?? 0) + (liked ? 1 : 0) }
      }
      return {
        comments: (p.comments ?? []).map((c, i) => {
          const replies = (c.replies ?? []).map(one)
          const open = l.open.includes(c.id)
          return { ...one(c, i), replies, hasReplies: replies.length > 0, open, toggleLabel: open ? 'Hide replies' : `${replies.length} ${replies.length === 1 ? 'reply' : 'replies'}` }
        }),
      }
    },
    actions: ({ local, update, emit }) => ({
      toggle(id: string) {
        const open = local().open
        update({ open: open.includes(id) ? open.filter((x) => x !== id) : [...open, id] })
      },
      like(id: string) {
        const liked = local().liked
        const on = !liked.includes(id)
        update({ liked: on ? [...liked, id] : liked.filter((x) => x !== id) })
        emit('like', { id, liked: on })
      },
    }),
  })
}
