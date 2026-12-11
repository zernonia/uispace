// Discover music: swipe albums right to keep them, left to skip; kept ones pile up in a list
// you can pin.
import { define } from '../define'
import type { SwipeDeckItem } from '../components/swipe-deck'
import type { PinItem } from '../components/pin-list'
export type { SwipeDeckItem, PinItem }

type Options = { heading?: string; subheading?: string; albums: SwipeDeckItem[]; onKeep?: (e: { id: string }) => void }

export function createMusicDiscover(options: Options) {
  return define(options, {
    props: ['heading', 'subheading', 'albums'],
    local: { kept: [] as PinItem[], skipped: 0 },
    reveal: 0.15,
    view: (p, l) => ({ heading: p.heading ?? '', subheading: p.subheading ?? '', albums: p.albums ?? [], kept: l.kept, empty: !l.kept.length, tally: `${l.kept.length} kept · ${l.skipped} skipped` }),
    actions: (ctx) => ({
      swipe(item: SwipeDeckItem, dir: number) {
        const l = ctx.local()
        if (dir > 0) {
          if (l.kept.some((k) => k.id === item.id)) return
          ctx.update({ kept: [{ id: item.id, title: item.title ?? item.id, meta: item.subtitle ?? '' }, ...l.kept] })
          ctx.emit('keep', { id: item.id })
        } else ctx.update({ skipped: l.skipped + 1 })
      },
    }),
  })
}
