// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineCrystal, type CrystalElement } from '@registry-pro/web/crystal'

export function mount(root: HTMLElement) {
  defineCrystal()

  const el = document.createElement('us-crystal') as CrystalElement
  el.innerHTML = "<strong class=\"pro-label\">Hold to spin</strong>"
  const apply = () => {
    el.speed = 0.3
  }
  apply()


  root.append(el)
}
