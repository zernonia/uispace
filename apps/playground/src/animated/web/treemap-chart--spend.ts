// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineTreemapChart, type TreemapChartElement } from '@registry/web/treemap-chart'
import { bundleTree, shuffleTree, kilobytes, spendTree, usdCompact } from '../items'

export function mount(root: HTMLElement) {
  defineTreemapChart()
  let data = spendTree
  const el = document.createElement('us-treemap-chart') as TreemapChartElement
  const apply = () => {
    el.data = data
    el.label = 'Spend'
    el.format = usdCompact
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
    data = shuffleTree(data)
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
  scene.innerHTML = "<div class=\"scene-chart-head\"><span><small>Spend by team</small><b>$1.94M</b></span><span class=\"scene-range\">Click a tile to open it</span></div><i data-demo-here></i>"
  scene.querySelector('[data-demo-here]')!.replaceWith(node)
  root.append(scene)
}
