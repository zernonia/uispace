// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineAngleSlider, type AngleSliderElement } from '@registry/web/angle-slider'
import { log } from '../../components/web/log'

export function mount(root: HTMLElement) {
  defineAngleSlider()

  const el = document.createElement('us-angle-slider') as AngleSliderElement
  const apply = () => {
    el.value = 200
    el.step = 5
  }
  apply()

  el.addEventListener('valuechange', (event) => {
    const e = (event as CustomEvent).detail
    log(root, `${e.value}°`)
  })
  root.append(el)
}
