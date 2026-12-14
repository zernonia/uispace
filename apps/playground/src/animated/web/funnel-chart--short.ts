// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineFunnelChart, type FunnelChartElement } from '@registry/web/funnel-chart'
import { signupFunnel, shuffleFunnel } from '../items'

export function mount(root: HTMLElement) {
  defineFunnelChart()
  let data = signupFunnel.slice(0, 3)
  const el = document.createElement('us-funnel-chart') as FunnelChartElement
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
  place(root, stack)
}

// The demo's scene: static markup around the component.
function place(root: HTMLElement, node: HTMLElement) {
  const scene = document.createElement('div')
  scene.className = "demo-scene scene-chart"
  scene.innerHTML = "<div class=\"scene-chart-head\"><span><small>Sign-up funnel</small><b>3.0%</b></span><em class=\"scene-delta\">↑ 0.4 pts</em><span class=\"scene-range\">Visit to paid</span></div><i data-demo-here></i>"
  scene.querySelector('[data-demo-here]')!.replaceWith(node)
  root.append(scene)
}
