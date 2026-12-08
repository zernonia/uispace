// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineKbd, type KbdElement } from '@registry/web/kbd'

export function mount(root: HTMLElement) {
  defineKbd()

  const el = document.createElement('uv-kbd') as KbdElement
  const apply = () => {
    el.keys = 'shift+k'
  }
  apply()

  root.append(el)
}
