// A roadmap you rank: drag the features into your order, see where each stands, and the top
// pick sums it up.
import { define } from '../define'
import type { SortableItem } from '../components/sortable-list'
import type { Step } from '../components/steps'
export type { SortableItem, Step }

type Options = { heading?: string; subheading?: string; items: SortableItem[]; stages: Step[]; stage?: number; onReorder?: (e: { ids: string[] }) => void }

export function createRoadmapVote(options: Options) {
  return define(options, {
    props: ['heading', 'subheading', 'items', 'stages', 'stage'],
    defaults: { stage: 1 },
    local: { order: null as string[] | null, saved: false },
    reveal: 0.15,
    view: (p, l) => {
      const items = p.items ?? []
      const order = l.order ?? items.map((x) => x.id)
      const top = items.find((x) => x.id === order[0])
      return { heading: p.heading ?? '', subheading: p.subheading ?? '', items, stages: p.stages ?? [], stage: p.stage ?? 0, top: top ? `Your top pick: ${top.label}` : '', saved: l.saved, saveLabel: l.saved ? 'Vote saved' : 'Save my vote', changed: !!l.order }
    },
    actions: (ctx) => ({
      reorder(items: SortableItem[]) { const ids = items.map((x) => x.id); ctx.update({ order: ids, saved: false }); ctx.emit('reorder', { ids }) },
      save() { ctx.update({ saved: true }) },
    }),
  })
}
