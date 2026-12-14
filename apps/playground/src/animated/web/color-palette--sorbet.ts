// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineColorPalette, type ColorPaletteElement } from '@registry/web/color-palette'
import { log } from '../../components/web/log'
import { palette, paletteSorbet } from '../items'

export function mount(root: HTMLElement) {
  defineColorPalette()

  const el = document.createElement('us-color-palette') as ColorPaletteElement
  const apply = () => {
    el.colors = paletteSorbet
    el.heading = 'Sorbet'
  }
  apply()

  el.addEventListener('copy', (event) => {
    const e = (event as CustomEvent).detail
    log(root, `Copied ${e.value}`)
  })
  root.append(el)
}
