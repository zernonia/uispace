// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineBarList, type BarListElement } from '@registry/web/bar-list'
import { topPages } from '../items'

export function mount(root: HTMLElement) {
  defineBarList()

  const el = document.createElement('uv-bar-list') as BarListElement
  const apply = () => {
    el.data = topPages
    el.valueLabel = 'views'
  }
  apply()

  root.append(el)
}
