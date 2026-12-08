// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineSpinner, type SpinnerElement } from '@registry/web/spinner'

export function mount(root: HTMLElement) {
  defineSpinner()
  let size = 'lg'
  const el = document.createElement('uv-spinner') as SpinnerElement
  const apply = () => {
    el.size = size
  }
  apply()

  root.append(el)
}
