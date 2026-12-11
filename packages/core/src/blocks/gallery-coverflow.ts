// A gallery: covers to flick through, with the one in front described below.
import { define } from '../define'
import type { CoverflowItem } from '../components/coverflow'

export interface GalleryItem extends CoverflowItem { text?: string; meta?: string }
type Options = { heading?: string; subheading?: string; items: GalleryItem[]; onChange?: (e: { id: string; index: number }) => void }

export function createGalleryCoverflow(options: Options) {
  return define(options, {
    props: ['heading', 'subheading', 'items'],
    local: { index: -1 },
    reveal: 0.15,
    view: (p, l) => {
      const items = p.items ?? []
      // The coverflow starts on its middle cover.
      const at = l.index < 0 ? Math.floor(Math.max(0, items.length - 1) / 2) : Math.min(l.index, Math.max(0, items.length - 1))
      const it = items[at]
      return { heading: p.heading ?? '', subheading: p.subheading ?? '', items, title: it?.title ?? '', text: it?.text ?? '', meta: it?.meta ?? '', counter: `${at + 1} / ${items.length}` }
    },
    actions: (ctx) => ({
      at(index: number) {
        if (index === ctx.local().index) return
        ctx.update({ index })
        ctx.emit('change', { id: ctx.props().items?.[index]?.id ?? '', index })
      },
    }),
  })
}
