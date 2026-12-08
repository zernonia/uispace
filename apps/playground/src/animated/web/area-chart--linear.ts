// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineAreaChart, type AreaChartElement } from '@registry/web/area-chart'
import { trafficSeries, trafficRows, shuffleRows } from '../items'

export function mount(root: HTMLElement) {
  defineAreaChart()
  let data = trafficRows
  const el = document.createElement('uv-area-chart') as AreaChartElement
  const apply = () => {
    el.series = trafficSeries
    el.data = data
    el.stacked = true
    el.curve = 'linear'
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
  root.append(stack)
}
