// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineLineChart, type LineChartElement } from '@registry/web/line-chart'
import { visitors, shuffle } from '../items'

export function mount(root: HTMLElement) {
  defineLineChart()
  let data = visitors
  const el = document.createElement('uv-line-chart') as LineChartElement
  const apply = () => {
    el.data = data
    el.format = { notation: 'compact' }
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
    data = shuffle(data)
    apply()
  })
  row.append(b0)
  stack.append(el, row)
  root.append(stack)
}
