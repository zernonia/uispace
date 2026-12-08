// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineRadialBarChart, type RadialBarChartElement } from '@registry/web/radial-bar-chart'
import { goals, shuffleGoals } from '../items'

export function mount(root: HTMLElement) {
  defineRadialBarChart()
  let data = goals
  const el = document.createElement('uv-radial-bar-chart') as RadialBarChartElement
  const apply = () => {
    el.data = data
    el.label = 'On track'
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
    data = shuffleGoals(data)
    apply()
  })
  row.append(b0)
  stack.append(el, row)
  root.append(stack)
}
