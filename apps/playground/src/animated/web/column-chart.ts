// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineColumnChart, type ColumnChartElement } from '@registry/web/column-chart'
import { revenueSeries, revenueRows, shuffleRows } from '../items'

export function mount(root: HTMLElement) {
  defineColumnChart()
  let data = revenueRows
  let stacked = false
  const el = document.createElement('uv-column-chart') as ColumnChartElement
  const apply = () => {
    el.series = revenueSeries
    el.data = data
    el.stacked = stacked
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
  const b1 = document.createElement('button')
  b1.type = 'button'
  b1.textContent = "Stack or group"
  b1.addEventListener('click', () => {
    stacked = !stacked
    apply()
  })
  row.append(b1)
  stack.append(el, row)
  root.append(stack)
}
