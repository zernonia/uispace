// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineImageZoom, type ImageZoomElement } from '@registry/web/image-zoom'
import { zoomImage } from '../items'

export function mount(root: HTMLElement) {
  defineImageZoom()

  const el = document.createElement('uv-image-zoom') as ImageZoomElement
  const apply = () => {
    el.src = zoomImage
    el.alt = 'A gradient poster with fine print'
    el.zoom = 1.5
  }
  apply()

  root.append(el)
}
