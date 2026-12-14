// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineRatioSlider, type RatioSliderElement } from '@registry/web/ratio-slider'
import { log } from '../../components/web/log'

export function mount(root: HTMLElement) {
  defineRatioSlider()

  const el = document.createElement('us-ratio-slider') as RatioSliderElement
  const apply = () => {
    el.value = 30
    el.leftLabel = 'Espresso'
    el.rightLabel = 'Milk'
    el.step = 5
    el.sound = true
  }
  apply()

  el.addEventListener('change', (event) => {
    const e = (event as CustomEvent).detail
    log(root, `${e.left}% / ${e.right}%`)
  })
  root.append(el)
}
