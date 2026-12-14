// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineGaugeChart, type GaugeChartElement } from '@registry/web/gauge-chart'
import { gaugeZones, nextScore, latencyZones } from '../items'

export function mount(root: HTMLElement) {
  defineGaugeChart()
  let value = 182
  const el = document.createElement('us-gauge-chart') as GaugeChartElement
  const apply = () => {
    el.value = value
    el.label = 'Latency, ms'
    el.zones = latencyZones
    el.max = 400
  }
  apply()


  const stack = document.createElement('div')
  stack.dataset.slot = 'stack'
  const row = document.createElement('div')
  row.dataset.slot = 'controls'
  const b0 = document.createElement('button')
  b0.type = 'button'
  b0.textContent = "New value"
  b0.addEventListener('click', () => {
    value = nextScore(value)
    apply()
  })
  row.append(b0)
  stack.append(el, row)
  place(root, stack)
}

// The demo's scene: static markup around the component.
function place(root: HTMLElement, node: HTMLElement) {
  const scene = document.createElement('div')
  scene.className = "demo-scene scene-chart scene-chart-gauge"
  scene.innerHTML = "<div class=\"scene-chart-head\"><span><small>API gateway</small><b>Latency</b></span><span class=\"scene-range\">Updated 1m ago</span></div><i data-demo-here></i>"
  scene.querySelector('[data-demo-here]')!.replaceWith(node)
  root.append(scene)
}
