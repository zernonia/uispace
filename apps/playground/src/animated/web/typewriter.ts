// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineTypewriter, type TypewriterElement } from '@registry/web/typewriter'
import { phrases } from '../items'

export function mount(root: HTMLElement) {
  defineTypewriter()

  const el = document.createElement('uv-typewriter') as TypewriterElement
  const apply = () => {
    el.words = phrases
  }
  apply()

  root.append(el)
}
