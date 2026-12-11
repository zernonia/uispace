// A photo story: the cover photo to zoom into, and the rest as a grid that opens in a lightbox.
import { define } from '../define'
import type { LightboxItem } from '../components/lightbox'
export type { LightboxItem }

type Options = { heading?: string; subheading?: string; cover: string; coverAlt?: string; photos: LightboxItem[]; story?: string; onOpen?: (e: { id: string }) => void }

export function createPhotoGrid(options: Options) {
  return define(options, {
    props: ['heading', 'subheading', 'cover', 'coverAlt', 'photos', 'story'],
    local: { viewing: '' },
    reveal: 0.15,
    view: (p, l) => ({ heading: p.heading ?? '', subheading: p.subheading ?? '', cover: p.cover ?? '', coverAlt: p.coverAlt ?? '', photos: p.photos ?? [], story: p.story ?? '', viewing: l.viewing ? `Viewing ${l.viewing}` : `${(p.photos ?? []).length} photos · tap one to open it` }),
    actions: (ctx) => ({
      open(item: LightboxItem, open: boolean) {
        ctx.update({ viewing: open ? item.title ?? item.id : '' })
        if (open) ctx.emit('open', { id: item.id })
      },
    }),
  })
}
