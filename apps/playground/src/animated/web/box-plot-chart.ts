// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineBoxPlotChart, type BoxPlotChartElement } from '@registry/web/box-plot-chart'
import { responseTimes, shuffleGroups, millis } from '../items'

export function mount(root: HTMLElement) {
  defineBoxPlotChart()
  let data = responseTimes
  const el = document.createElement('us-box-plot-chart') as BoxPlotChartElement
  const apply = () => {
    el.data = data
    el.label = 'Milliseconds, 40 requests each'
    el.format = millis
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
    data = shuffleGroups(data)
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
  scene.innerHTML = "<div class=\"scene-chart-head\"><span><small>Response time by endpoint</small><b>p50 214 ms</b></span><span class=\"scene-range\">Last hour</span></div><i data-demo-here></i>"
  scene.querySelector('[data-demo-here]')!.replaceWith(node)
  root.append(scene)
}
