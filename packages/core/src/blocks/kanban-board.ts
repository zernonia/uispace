// A project board: the people on it, a count per column with how much is done, and the kanban
// itself; moving a card updates the counts and says what moved.
import { define } from '../define'
import type { KanbanColumn } from '../components/kanban'
import type { Avatar } from '../components/avatar-stack'
export type { KanbanColumn, Avatar }

type Options = { heading?: string; subheading?: string; columns: KanbanColumn[]; people?: Avatar[]; onMove?: (e: { card: string; from: string; to: string }) => void }

export function createKanbanBoard(options: Options) {
  return define(options, {
    props: ['heading', 'subheading', 'columns', 'people'],
    defaults: { people: [] },
    local: { counts: null as Record<string, number> | null, last: '' },
    reveal: 0.15,
    view: (p, l) => {
      const cols = p.columns ?? []
      const counts = l.counts ?? Object.fromEntries(cols.map((c) => [c.id, c.cards.length]))
      const total = cols.reduce((a, c) => a + (counts[c.id] ?? 0), 0)
      const done = counts[cols[cols.length - 1]?.id] ?? 0
      return {
        heading: p.heading ?? '', subheading: p.subheading ?? '',
        columns: cols,
        people: p.people ?? [],
        summary: cols.map((c) => ({ id: c.id, title: c.title, count: counts[c.id] ?? 0 })),
        done: `${total ? Math.round((done / total) * 100) : 0}%`,
        doneText: `${done} of ${total} done`,
        last: l.last,
      }
    },
    actions: (ctx) => ({
      move(card: string, from: string, to: string) {
        const cols = ctx.props().columns ?? []
        const counts = { ...(ctx.local().counts ?? Object.fromEntries(cols.map((c) => [c.id, c.cards.length]))) }
        if (from !== to) { counts[from] = (counts[from] ?? 1) - 1; counts[to] = (counts[to] ?? 0) + 1 }
        const name = (id: string) => cols.find((c) => c.id === id)?.title ?? id
        ctx.update({ counts, last: from === to ? `Reordered “${card}”` : `Moved “${card}” to ${name(to)}` })
        ctx.emit('move', { card, from, to })
      },
    }),
  })
}
