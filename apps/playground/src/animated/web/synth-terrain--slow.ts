// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineSynthTerrain, type SynthTerrainElement } from '@registry-pro/web/synth-terrain'

export function mount(root: HTMLElement) {
  defineSynthTerrain()

  const el = document.createElement('us-synth-terrain') as SynthTerrainElement
  el.innerHTML = "<strong class=\"pro-label\">Hold to speed up</strong>"
  const apply = () => {
    el.speed = 0.3
  }
  apply()


  root.append(el)
}
