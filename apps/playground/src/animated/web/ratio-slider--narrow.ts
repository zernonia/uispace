// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineRatioSlider, type RatioSliderElement } from '@registry/web/ratio-slider'
import { log } from '../../components/web/log'

export function mount(root: HTMLElement) {
  defineRatioSlider()

  const el = document.createElement('us-ratio-slider') as RatioSliderElement
  const apply = () => {
    el.value = 92
    el.leftLabel = 'Stocks'
    el.rightLabel = 'Bonds'
  }
  apply()

  el.addEventListener('change', (event) => {
    const e = (event as CustomEvent).detail
    log(root, `${e.left}% / ${e.right}%`)
  })
  root.append(el)
}
