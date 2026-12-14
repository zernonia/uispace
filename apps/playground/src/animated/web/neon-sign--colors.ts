// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineNeonSign, type NeonSignElement } from '@registry-pro/web/neon-sign'

export function mount(root: HTMLElement) {
  defineNeonSign()

  const el = document.createElement('us-neon-sign') as NeonSignElement
  const apply = () => {
    el.text = 'open late'
    el.colors = ['#22d3ee', '#a78bfa', '#f472b6']
  }
  apply()


  root.append(el)
}
