// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineJellyCube, type JellyCubeElement } from '@registry-pro/web/jelly-cube'

export function mount(root: HTMLElement) {
  defineJellyCube()

  const el = document.createElement('us-jelly-cube') as JellyCubeElement
  el.innerHTML = "<strong class=\"pro-label\">Poke the jelly</strong>"
  const apply = () => {
    el.speed = 0.3
  }
  apply()


  root.append(el)
}
