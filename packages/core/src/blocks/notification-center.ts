// A notification centre: All and Unread tabs with counts, the list (opening marks read,
// dismissing removes), Mark all read, and preferences beside it.
import { define } from '../define'
import type { Notice } from '../components/notification-list'
import type { SettingsGroup } from '../components/settings-list'
export type { Notice, SettingsGroup }

type Options = { heading?: string; subheading?: string; items: Notice[]; groups: SettingsGroup[]; onOpen?: (e: { id: string }) => void }

export function createNotificationCenter(options: Options) {
  let cache = { key: null as unknown, tab: '', shown: [] as Notice[] }
  return define(options, {
    props: ['heading', 'subheading', 'items', 'groups'],
    local: { items: null as Notice[] | null, tab: 'all' },
    reveal: 0.15,
    view: (p, l) => {
      const all = l.items ?? p.items ?? []
      const unread = all.filter((n) => n.unread).length
      if (cache.key !== all || cache.tab !== l.tab) cache = { key: all, tab: l.tab, shown: l.tab === 'unread' ? all.filter((n) => n.unread) : all }
      return {
        heading: p.heading ?? '', subheading: p.subheading ?? '',
        tab: l.tab,
        tabs: [{ id: 'all', label: `All · ${all.length}` }, { id: 'unread', label: `Unread · ${unread}` }],
        shown: cache.shown,
        groups: p.groups ?? [],
        unread,
        empty: !cache.shown.length,
      }
    },
    actions: (ctx) => {
      const all = () => ctx.local().items ?? ctx.props().items ?? []
      return {
        tab(id: string) { if (id !== ctx.local().tab) ctx.update({ tab: id }) },
        open(id: string) {
          ctx.update({ items: all().map((n) => (n.id === id ? { ...n, unread: false } : n)) })
          ctx.emit('open', { id })
        },
        dismiss(id: string) { ctx.update({ items: all().filter((n) => n.id !== id) }) },
      }
    },
  })
}
