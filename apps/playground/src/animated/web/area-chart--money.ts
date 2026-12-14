// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineAreaChart, type AreaChartElement } from '@registry/web/area-chart'
import { trafficSeries, trafficRows, shuffleRows, money } from '../items'

export function mount(root: HTMLElement) {
  defineAreaChart()
  let data = trafficRows
  const el = document.createElement('us-area-chart') as AreaChartElement
  const apply = () => {
    el.series = trafficSeries
    el.data = data
    el.stacked = true
    el.format = money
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
    data = shuffleRows(data)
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
  scene.innerHTML = "<div class=\"scene-chart-head\"><span><small>Visitors by channel</small><b>184,920</b></span><em class=\"scene-delta\">↑ 12.4%</em><span class=\"scene-range\">Jan – Sep</span></div><i data-demo-here></i>"
  scene.querySelector('[data-demo-here]')!.replaceWith(node)
  root.append(scene)
}
