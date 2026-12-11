// A mail client in two panes: the list on one side and the open message on the other. Stars pop,
// archiving folds a message away, and on a narrow screen the message slides over the list.
import { define } from '../define'

export interface Mail { id: string; from: string; email?: string; subject: string; preview: string; body?: string; time: string; unread?: boolean; starred?: boolean; label?: string; /** A photo of the sender. */ avatar?: string }
type Options = { mails: Mail[]; onArchive?: (e: { id: string }) => void; onReply?: (e: { id: string }) => void }

export function createInboxSplit(options: Options) {
  return define(options, {
    props: ['mails'],
    local: { open: '', read: [] as string[], starred: null as string[] | null, archived: [] as string[], shown: false },
    reveal: 0.15,
    view: (p, l) => {
      const all = (p.mails ?? []).filter((m) => !l.archived.includes(m.id))
      const starred = l.starred ?? (p.mails ?? []).filter((m) => m.starred).map((m) => m.id)
      const open = all.find((m) => m.id === l.open) ?? all[0]
      const init = (n: string) => n.split(/\s+/).map((w) => w[0]).join('').slice(0, 2).toUpperCase()
      const hue = (n: string) => [...n].reduce((h, c) => (h * 31 + c.charCodeAt(0)) % 360, 7)
      return {
        shown: l.shown, unread: all.filter((m) => m.unread && !l.read.includes(m.id)).length,
        mails: all.map((m, i) => ({ ...m, i, on: m.id === open?.id, unread: !!m.unread && !l.read.includes(m.id) && m.id !== open?.id, starred: starred.includes(m.id), initials: init(m.from), hue: hue(m.from), label: m.label ?? '',
          starLabel: starred.includes(m.id) ? `Unstar ${m.subject}` : `Star ${m.subject}` })),
        open: open ? [{ ...open, initials: init(open.from), hue: hue(open.from), email: open.email ?? '', label: open.label ?? '', paragraphs: (open.body ?? open.preview).split('\n\n').map((t, i) => ({ id: `${open.id}${i}`, t })) }] : [],
        empty: !all.length,
      }
    },
    actions: (ctx) => {
      const stars = () => ctx.local().starred ?? (ctx.props().mails ?? []).filter((m) => m.starred).map((m) => m.id)
      return {
        open(id: string) {
          const l = ctx.local()
          ctx.update({ open: id, read: l.read.includes(id) ? l.read : [...l.read, id], shown: true })
        },
        back() {
          ctx.update({ shown: false })
        },
        star(id: string) {
          const s = stars()
          ctx.update({ starred: s.includes(id) ? s.filter((x) => x !== id) : [...s, id] })
        },
        archive(id: string) {
          ctx.update({ archived: [...ctx.local().archived, id], open: '', shown: false })
          ctx.emit('archive', { id })
        },
        reply(id: string) {
          ctx.emit('reply', { id })
        },
      }
    },
  })
}
