// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineInputGroup, type InputGroupElement } from '@registry/web/input-group'
import { log } from '../../components/web/log'

export function mount(root: HTMLElement) {
  defineInputGroup()

  const el = document.createElement('uv-input-group') as InputGroupElement
  el.innerHTML = "<span slot=\"suffix\">px</span>"
  const apply = () => {
    el.placeholder = '1200'
    el.type = 'number'
  }
  apply()
  el.addEventListener('valuechange', (event) => {
    const e = (event as CustomEvent).detail
    log(root, `Width: ${e.value}px`)
  })
  root.append(el)
}
