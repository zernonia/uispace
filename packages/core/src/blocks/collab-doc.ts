// A shared document: rename it in place (it saves), see who is editing, react, and read the
// comments beside it.
import { define } from '../define'
import type { Avatar } from '../components/avatar-stack'
import type { StatusKind } from '../components/status'
import type { Reaction } from '../components/reaction-bar'
import type { ThreadComment } from '../components/comment-thread'
export type { Avatar, Reaction, ThreadComment }

type Options = { heading?: string; subheading?: string; title: string; editors: Avatar[]; reactions: Reaction[]; comments: ThreadComment[]; body?: string[]; onRename?: (e: { title: string }) => void }

export function createCollabDoc(options: Options) {
  let timer: ReturnType<typeof setTimeout> | undefined
  return define(options, {
    props: ['heading', 'subheading', 'title', 'editors', 'reactions', 'comments', 'body'],
    defaults: { body: [] },
    local: { title: '', saving: false },
    reveal: 0.15,
    view: (p, l) => ({
      heading: p.heading ?? '', subheading: p.subheading ?? '',
      title: l.title || p.title || '',
      editors: p.editors ?? [],
      reactions: p.reactions ?? [],
      comments: p.comments ?? [],
      body: (p.body ?? []).map((t, i) => ({ id: String(i), t })),
      status: (l.saving ? 'maintenance' : 'online') as StatusKind,
      statusLabel: l.saving ? 'Saving…' : 'Saved',
      editing: `${p.editors?.length ?? 0} editing`,
    }),
    actions: (ctx) => ({
      rename(title: string) {
        if (!title.trim() || title === (ctx.local().title || ctx.props().title)) return
        ctx.update({ title, saving: true })
        ctx.emit('rename', { title })
        clearTimeout(timer)
        timer = setTimeout(() => ctx.update({ saving: false }), 700)
      },
    }),
    mount: () => () => clearTimeout(timer),
  })
}
