// A release checklist: tick the steps, and Release opens up once every one is done; the last
// release's time is kept beside it.
import { define } from '../define'
import type { Todo } from '../components/todo-check'
export type { Todo }

type Options = { heading?: string; subheading?: string; version: string; items: Todo[]; last?: string; onRelease?: (e: { version: string }) => void }

export function createReleaseChecklist(options: Options) {
  return define(options, {
    props: ['heading', 'subheading', 'version', 'items', 'last'],
    local: { done: {} as Record<string, boolean>, released: '' },
    reveal: 0.15,
    view: (p, l) => {
      const items = p.items ?? []
      const done = items.filter((t) => l.done[t.id] ?? t.done).length
      const ready = items.length > 0 && done === items.length
      return {
        heading: p.heading ?? '', subheading: p.subheading ?? '',
        version: p.version ?? '',
        items,
        percent: items.length ? Math.round((done / items.length) * 100) : 0,
        doneText: `${done} of ${items.length} checks`,
        ready: ready && !l.released,
        released: !!l.released,
        last: l.released || p.last || new Date(Date.now() - 3 * 864e5).toISOString(),
        lastLabel: l.released ? 'Released' : 'Last release',
        buttonLabel: l.released ? `Released ${p.version}` : ready ? `Release ${p.version}` : 'Finish the checks first',
      }
    },
    actions: (ctx) => ({
      toggle(id: string, done: boolean) { ctx.update({ done: { ...ctx.local().done, [id]: done } }) },
      release() {
        const v = ctx.props()
        const items = v.items ?? []
        if (ctx.local().released || items.some((t) => !(ctx.local().done[t.id] ?? t.done))) return
        ctx.update({ released: new Date().toISOString() })
        ctx.emit('release', { version: v.version })
      },
    }),
  })
}
