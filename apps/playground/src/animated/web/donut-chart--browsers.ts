// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineDonutChart, type DonutChartElement } from '@registry/web/donut-chart'
import { traffic, browsers } from '../items'

export function mount(root: HTMLElement) {
  defineDonutChart()

  const el = document.createElement('us-donut-chart') as DonutChartElement
  const apply = () => {
    el.data = browsers
    el.label = 'Visitors'
  }
  apply()


  place(root, el)
}

// The demo's scene: static markup around the component.
function place(root: HTMLElement, node: HTMLElement) {
  const scene = document.createElement('div')
  scene.className = "demo-scene scene-chart scene-chart-narrow"
  scene.innerHTML = "<div class=\"scene-chart-head\"><span><small>Traffic sources</small><b>9,640</b></span><em class=\"scene-delta\">↑ 3.2%</em><span class=\"scene-range\">This week</span></div><i data-demo-here></i>"
  scene.querySelector('[data-demo-here]')!.replaceWith(node)
  root.append(scene)
}
