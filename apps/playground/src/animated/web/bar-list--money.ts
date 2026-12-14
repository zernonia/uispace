// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineBarList, type BarListElement } from '@registry/web/bar-list'
import { topPages, plansRevenue, money } from '../items'

export function mount(root: HTMLElement) {
  defineBarList()

  const el = document.createElement('us-bar-list') as BarListElement
  const apply = () => {
    el.data = plansRevenue
    el.valueLabel = 'revenue'
    el.format = money
  }
  apply()


  place(root, el)
}

// The demo's scene: static markup around the component.
function place(root: HTMLElement, node: HTMLElement) {
  const scene = document.createElement('div')
  scene.className = "demo-scene scene-chart scene-chart-narrow"
  scene.innerHTML = "<div class=\"scene-chart-head\"><span><small>Top pages</small><b>45,890</b></span><em class=\"scene-delta\">↑ 6.3%</em><span class=\"scene-range\">Last 30 days</span></div><i data-demo-here></i>"
  scene.querySelector('[data-demo-here]')!.replaceWith(node)
  root.append(scene)
}
