// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineFunnelChart, type FunnelChartElement } from '@registry/web/funnel-chart'
import { signupFunnel, shuffleFunnel } from '../items'

export function mount(root: HTMLElement) {
  defineFunnelChart()
  let data = signupFunnel
  const el = document.createElement('uv-funnel-chart') as FunnelChartElement
  const apply = () => {
    el.data = data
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
    data = shuffleFunnel(data)
    apply()
  })
  row.append(b0)
  stack.append(el, row)
  root.append(stack)
}
