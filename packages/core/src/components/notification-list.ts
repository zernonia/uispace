// Notifications: unread ones carry a dot that shrinks away as they are read, one at a time or
// all at once, and a dismissed one folds out of the list.
import { define } from '../define'

export interface Notice { id: string; title: string; text?: string; time: string; unread?: boolean; kind?: 'mention' | 'deploy' | 'billing' | 'comment' | 'alert' }
type Options = { items: Notice[]; heading?: string; onDismiss?: (e: { id: string }) => void; onOpen?: (e: { id: string }) => void }

const MARK: Record<string, string> = { mention: '@', deploy: '▲', billing: '$', comment: '“', alert: '!' }

export function createNotificationList(options: Options) {
  return define(options, {
    props: ['items', 'heading'],
    defaults: { heading: 'Notifications' },
    local: { read: [] as string[], gone: [] as string[] },
    view: (p, l) => {
      const items = (p.items ?? []).filter((n) => !l.gone.includes(n.id)).map((n, i) => ({ ...n, i, unread: !!n.unread && !l.read.includes(n.id), mark: MARK[n.kind ?? 'comment'] ?? '•', kind: n.kind ?? 'comment', text: n.text ?? '' }))
      const unread = items.filter((n) => n.unread).length
      return { heading: p.heading ?? 'Notifications', items, unread, count: unread ? `${unread} new` : 'All caught up', empty: items.length === 0 }
    },
    actions: ({ props, local, update, emit }) => ({
      open(id: string) {
        update({ read: [...local().read, id] })
        emit('open', { id })
      },
      readAll() {
        update({ read: (props().items ?? []).map((n) => n.id) })
      },
      dismiss(id: string) {
        update({ gone: [...local().gone, id] })
        emit('dismiss', { id })
      },
    }),
  })
}
