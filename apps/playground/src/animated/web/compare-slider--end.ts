// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineCompareSlider, type CompareSliderElement } from '@registry/web/compare-slider'

export function mount(root: HTMLElement) {
  defineCompareSlider()

  const el = document.createElement('us-compare-slider') as CompareSliderElement
  el.innerHTML = "<div slot=\"before\" class=\"compare-demo compare-demo-before\"><b>Before</b></div><div slot=\"after\" class=\"compare-demo compare-demo-after\"><b>After</b></div>"
  const apply = () => {
    el.position = 80
  }
  apply()


  root.append(el)
}
