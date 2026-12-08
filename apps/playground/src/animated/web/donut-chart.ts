// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineDonutChart, type DonutChartElement } from '@registry/web/donut-chart'
import { traffic } from '../items'

export function mount(root: HTMLElement) {
  defineDonutChart()

  const el = document.createElement('uv-donut-chart') as DonutChartElement
  const apply = () => {
    el.data = traffic
    el.label = 'Visits'
  }
  apply()

  root.append(el)
}
