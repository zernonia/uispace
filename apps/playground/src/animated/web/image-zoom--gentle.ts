// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineImageZoom, type ImageZoomElement } from '@registry/web/image-zoom'
import { zoomImage } from '../items'

export function mount(root: HTMLElement) {
  defineImageZoom()

  const el = document.createElement('us-image-zoom') as ImageZoomElement
  const apply = () => {
    el.src = zoomImage
    el.alt = 'Spices, baskets and dried flowers on a market stall'
    el.zoom = 1.5
  }
  apply()


  root.append(el)
}
