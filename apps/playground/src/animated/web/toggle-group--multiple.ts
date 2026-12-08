// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineToggleGroup, type ToggleGroupElement } from '@registry/web/toggle-group'
import { log } from '../../components/web/log'
import { alignOptions } from '../items'

export function mount(root: HTMLElement) {
  defineToggleGroup()

  const el = document.createElement('uv-toggle-group') as ToggleGroupElement
  const apply = () => {
    el.items = alignOptions
    el.multiple = true
  }
  apply()
  el.addEventListener('valuechange', (event) => {
    const e = (event as CustomEvent).detail
    log(root, `Aligned ${e.value.join(', ')}`)
  })
  root.append(el)
}
