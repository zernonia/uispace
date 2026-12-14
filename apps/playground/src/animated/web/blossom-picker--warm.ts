// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineBlossomPicker, type BlossomPickerElement } from '@registry/web/blossom-picker'
import { log } from '../../components/web/log'

export function mount(root: HTMLElement) {
  defineBlossomPicker()

  const el = document.createElement('us-blossom-picker') as BlossomPickerElement
  const apply = () => {
    el.hues = [0, 12, 24, 36, 48, 60, 72, 84, 340, 320, 300, 350]
    el.pastels = [20, 50, 80, 10]
  }
  apply()

  el.addEventListener('change', (event) => {
    const e = (event as CustomEvent).detail
    log(root, `${e.hex} (petal ${e.index}, shade ${e.shade})`)
  })
  root.append(el)
}
