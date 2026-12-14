// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineGalleryCoverflow, type GalleryCoverflowElement } from '@registry/web/gallery-coverflow'
import { log } from '../../components/web/log'
import { galleryItems } from '../items'

export function mount(root: HTMLElement) {
  defineGalleryCoverflow()

  const el = document.createElement('us-gallery-coverflow') as GalleryCoverflowElement
  const apply = () => {
    el.heading = 'Field notes'
    el.subheading = 'A year of photographs, one place at a time.'
    el.items = galleryItems
  }
  apply()

  el.addEventListener('change', (event) => {
    const e = (event as CustomEvent).detail
    log(root, `Showing ${e.id}`)
  })
  root.append(el)
}
