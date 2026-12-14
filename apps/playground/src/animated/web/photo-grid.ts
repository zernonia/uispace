// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { definePhotoGrid, type PhotoGridElement } from '@registry/web/photo-grid'
import { log } from '../../components/web/log'
import { zoomImage, photos } from '../items'

export function mount(root: HTMLElement) {
  definePhotoGrid()

  const el = document.createElement('us-photo-grid') as PhotoGridElement
  const apply = () => {
    el.heading = 'Seven days in Morocco'
    el.subheading = 'A photo story.'
    el.cover = zoomImage
    el.coverAlt = 'A spice stall in the souk'
    el.photos = photos
    el.story = 'Marrakesh, early morning: the souk before the crowds. Hover the photo to look closer.'
  }
  apply()

  el.addEventListener('open', (event) => {
    const e = (event as CustomEvent).detail
    log(root, `Opened ${e.id}`)
  })
  root.append(el)
}
