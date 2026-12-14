// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineParticleMorph, type ParticleMorphElement } from '@registry-pro/web/particle-morph'

export function mount(root: HTMLElement) {
  defineParticleMorph()

  const el = document.createElement('us-particle-morph') as ParticleMorphElement
  el.innerHTML = "<strong class=\"pro-label\">Click to morph</strong>"
  const apply = () => {
    // no props
  }
  apply()


  root.append(el)
}
