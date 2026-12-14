// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineColorStudio, type ColorStudioElement } from '@registry/web/color-studio'
import { log } from '../../components/web/log'
import { studioColors } from '../items'

export function mount(root: HTMLElement) {
  defineColorStudio()

  const el = document.createElement('us-color-studio') as ColorStudioElement
  const apply = () => {
    el.heading = 'Colour studio'
    el.subheading = 'Bloom, shade, keep.'
    el.colors = studioColors
  }
  apply()

  el.addEventListener('add', (event) => {
    const e = (event as CustomEvent).detail
    log(root, `Added ${e.value}`)
  })
  root.append(el)
}
