// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineHeatmapChart, type HeatmapChartElement } from '@registry/web/heatmap-chart'
import { activity } from '../items'

export function mount(root: HTMLElement) {
  defineHeatmapChart()

  const el = document.createElement('uv-heatmap-chart') as HeatmapChartElement
  const apply = () => {
    el.data = activity
    el.unit = 'commits'
  }
  apply()

  root.append(el)
}
