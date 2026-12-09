// A heading on one side and a list of features on the other; the row under the pointer (or
// focus) opens to its detail while the others close.
import { define } from '../define'

export interface ListFeature { id: string; title: string; text: string; tag?: string }
type Options = { heading: string; subheading?: string; eyebrow?: string; items: ListFeature[]; button?: string; onAction?: (e: Record<string, never>) => void }

export function createFeaturesList(options: Options) {
  return define(options, {
    props: ['heading', 'subheading', 'eyebrow', 'items', 'button'],
    defaults: { subheading: '', eyebrow: '', button: '' },
    local: { open: '' },
    reveal: 0.2,
    view: (p, l) => {
      const items = p.items ?? []
      const open = l.open || items[0]?.id || ''
      return {
        heading: p.heading ?? '', subheading: p.subheading ?? '', eyebrow: p.eyebrow ?? '', button: p.button ?? '',
        items: items.map((it, i) => ({ ...it, i, n: String(i + 1).padStart(2, '0'), on: it.id === open, tag: it.tag ?? '' })),
      }
    },
    actions: (ctx) => ({
      open(id: string) {
        if (ctx.local().open !== id) ctx.update({ open: id })
      },
      action() {
        ctx.emit('action', {})
      },
    }),
  })
}
