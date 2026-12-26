// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineImageLens, type ImageLensElement } from '@registry/web/image-lens'
import { log } from '../../components/web/log'
import { lensPhoto, lensLarge } from '../items'

export function mount(root: HTMLElement) {
  defineImageLens()

  const el = document.createElement('us-image-lens') as ImageLensElement
  const apply = () => {
    el.src = lensPhoto
    el.large = lensLarge
    el.alt = 'A pair of red running shoes'
  }
  apply()

  el.addEventListener('zoomchange', (event) => {
    const e = (event as CustomEvent).detail
    log(root, `${e.zoom}× closer`)
  })
  root.append(el)
}
