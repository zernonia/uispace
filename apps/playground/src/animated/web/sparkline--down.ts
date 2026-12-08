// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineSparkline, type SparklineElement } from '@registry/web/sparkline'
import { sparkSets } from '../items'

export function mount(root: HTMLElement) {
  defineSparkline()

  const el = document.createElement('uv-sparkline') as SparklineElement
  const apply = () => {
    el.data = sparkSets[1]
    el.label = 'Churn'
  }
  apply()

  root.append(el)
}
