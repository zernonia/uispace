// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineGearTrain, type GearTrainElement } from '@registry-pro/web/gear-train'

export function mount(root: HTMLElement) {
  defineGearTrain()

  const el = document.createElement('us-gear-train') as GearTrainElement
  el.innerHTML = "<strong class=\"pro-label\">Drive the gears</strong>"
  const apply = () => {
    el.colors = ['#22d3ee', '#a78bfa', '#f472b6']
  }
  apply()


  root.append(el)
}
