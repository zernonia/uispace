// A keyboard shortcut sheet: shortcuts in groups, filtered as you type, with the matching words
// marked.
import { define } from '../define'

export interface ShortcutGroup { id: string; label: string; items: { keys: string[]; label: string }[] }
type Options = { groups: ShortcutGroup[]; placeholder?: string }

export function createShortcutList(options: Options) {
  return define(options, {
    props: ['groups', 'placeholder'],
    defaults: { placeholder: 'Search shortcuts' },
    local: { q: '' },
    view: (p, l) => {
      const q = l.q.trim().toLowerCase()
      const groups = (p.groups ?? [])
        .map((g) => ({
          id: g.id,
          label: g.label,
          items: g.items
            .filter((it) => !q || it.label.toLowerCase().includes(q) || it.keys.join(' ').toLowerCase().includes(q))
            .map((it, i) => {
              const at = q ? it.label.toLowerCase().indexOf(q) : -1
              return { id: `${g.id}-${i}`, i, keys: it.keys.map((k, j) => ({ id: `${j}`, k })), before: at < 0 ? it.label : it.label.slice(0, at), hit: at < 0 ? '' : it.label.slice(at, at + q.length), after: at < 0 ? '' : it.label.slice(at + q.length) }
            }),
        }))
        .filter((g) => g.items.length)
      return { placeholder: p.placeholder ?? 'Search shortcuts', groups, none: groups.length === 0, q: l.q }
    },
    actions: ({ update }) => ({
      search(q: string) {
        update({ q })
      },
    }),
    mount(el, _ctx, actions) {
      const input = el?.querySelector<HTMLInputElement>('[data-slot=shortcut-list-search]')
      const on = () => actions.search(input!.value)
      input?.addEventListener('input', on)
      return () => input?.removeEventListener('input', on)
    },
  })
}
