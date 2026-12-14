// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineGelButton, type GelButtonElement } from '@registry-pro/web/gel-button'

export function mount(root: HTMLElement) {
  defineGelButton()

  const el = document.createElement('us-gel-button') as GelButtonElement
  el.innerHTML = "<strong class=\"pro-label\">Press me</strong>"
  const apply = () => {
    el.speed = 0.3
  }
  apply()


  root.append(el)
}
