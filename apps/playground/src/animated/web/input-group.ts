// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineInputGroup, type InputGroupElement } from '@registry/web/input-group'
import { log } from '../../components/web/log'

export function mount(root: HTMLElement) {
  defineInputGroup()

  const el = document.createElement('uv-input-group') as InputGroupElement
  el.innerHTML = "<span slot=\"prefix\">https://</span><span slot=\"suffix\">.uiverse.dev</span>"
  const apply = () => {
    el.placeholder = 'my-site'
  }
  apply()
  el.addEventListener('valuechange', (event) => {
    const e = (event as CustomEvent).detail
    log(root, `Address: ${e.value}`)
  })
  root.append(el)
}
