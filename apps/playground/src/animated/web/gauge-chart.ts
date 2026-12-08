// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineGaugeChart, type GaugeChartElement } from '@registry/web/gauge-chart'
import { gaugeZones, nextScore } from '../items'

export function mount(root: HTMLElement) {
  defineGaugeChart()
  let value = 72
  const el = document.createElement('uv-gauge-chart') as GaugeChartElement
  const apply = () => {
    el.value = value
    el.label = 'Health score'
    el.zones = gaugeZones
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
  root.append(stack)
}
