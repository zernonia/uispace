// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineEditable, type EditableElement } from '@registry/web/editable'
import { log } from '../../components/web/log'

export function mount(root: HTMLElement) {
  defineEditable()

  const el = document.createElement('uv-editable') as EditableElement
  const apply = () => {
    el.value = ''
    el.placeholder = 'Name this board'
  }
  apply()
  el.addEventListener('valuechange', (event) => {
    const e = (event as CustomEvent).detail
    log(root, `Renamed to “${e.value}”`)
  })
  root.append(el)
}
