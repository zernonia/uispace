// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineOrigamiCrane, type OrigamiCraneElement } from '@registry-pro/web/origami-crane'

export function mount(root: HTMLElement) {
  defineOrigamiCrane()

  const el = document.createElement('us-origami-crane') as OrigamiCraneElement
  el.innerHTML = "<strong class=\"pro-label\">Fly with it</strong>"
  const apply = () => {
    el.speed = 0.3
  }
  apply()


  root.append(el)
}
