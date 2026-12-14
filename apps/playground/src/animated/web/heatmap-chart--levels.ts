// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineHeatmapChart, type HeatmapChartElement } from '@registry/web/heatmap-chart'
import { activity } from '../items'

export function mount(root: HTMLElement) {
  defineHeatmapChart()

  const el = document.createElement('us-heatmap-chart') as HeatmapChartElement
  const apply = () => {
    el.data = activity
    el.unit = 'commits'
    el.levels = 3
  }
  apply()


  place(root, el)
}

// The demo's scene: static markup around the component.
function place(root: HTMLElement, node: HTMLElement) {
  const scene = document.createElement('div')
  scene.className = "demo-scene scene-chart scene-chart-wide"
  scene.innerHTML = "<div class=\"scene-chart-head\"><span><small>Contributions</small><b>845</b></span><em class=\"scene-delta\">↑ 31%</em><span class=\"scene-range\">Last 6 months</span></div><i data-demo-here></i>"
  scene.querySelector('[data-demo-here]')!.replaceWith(node)
  root.append(scene)
}
