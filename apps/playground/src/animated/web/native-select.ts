// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineNativeSelect, type NativeSelectElement } from '@registry/web/native-select'
import { log } from '../../components/web/log'
import { selectOptions } from '../items'

export function mount(root: HTMLElement) {
  defineNativeSelect()

  const el = document.createElement('uv-native-select') as NativeSelectElement
  const apply = () => {
    el.options = selectOptions
    el.placeholder = 'Framework'
  }
  apply()
  el.addEventListener('valuechange', (event) => {
    const e = (event as CustomEvent).detail
    log(root, `Picked ${e.value}`)
  })
  root.append(el)
}
