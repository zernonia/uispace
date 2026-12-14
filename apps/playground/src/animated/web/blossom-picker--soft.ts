// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineBlossomPicker, type BlossomPickerElement } from '@registry/web/blossom-picker'
import { log } from '../../components/web/log'

export function mount(root: HTMLElement) {
  defineBlossomPicker()

  const el = document.createElement('us-blossom-picker') as BlossomPickerElement
  const apply = () => {
    el.selected = 15
    el.shade = 64
  }
  apply()

  el.addEventListener('change', (event) => {
    const e = (event as CustomEvent).detail
    log(root, `${e.hex} (petal ${e.index}, shade ${e.shade})`)
  })
  root.append(el)
}
