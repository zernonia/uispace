// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineScatterChart, type ScatterChartElement } from '@registry/web/scatter-chart'
import { dealSeries, dealPoints, jiggle } from '../items'

export function mount(root: HTMLElement) {
  defineScatterChart()
  let points = dealPoints
  const el = document.createElement('us-scatter-chart') as ScatterChartElement
  const apply = () => {
    el.series = dealSeries.slice(0, 1)
    el.points = points
    el.xLabel = 'Days to close'
    el.yLabel = 'Deal size ($k)'
  }
  apply()


  const stack = document.createElement('div')
  stack.dataset.slot = 'stack'
  const row = document.createElement('div')
  row.dataset.slot = 'controls'
  const b0 = document.createElement('button')
  b0.type = 'button'
  b0.textContent = "New data"
  b0.addEventListener('click', () => {
    points = jiggle(points)
    apply()
  })
  row.append(b0)
  stack.append(el, row)
  place(root, stack)
}

// The demo's scene: static markup around the component.
function place(root: HTMLElement, node: HTMLElement) {
  const scene = document.createElement('div')
  scene.className = "demo-scene scene-chart"
  scene.innerHTML = "<div class=\"scene-chart-head\"><span><small>Deals closed vs lost</small><b>$2.4M</b></span><em class=\"scene-delta\">↑ 9.2%</em><span class=\"scene-range\">Pipeline, Q3</span></div><i data-demo-here></i>"
  scene.querySelector('[data-demo-here]')!.replaceWith(node)
  root.append(scene)
}
