// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { definePyramidChart, type PyramidChartElement } from '@registry/web/pyramid-chart'
import { populationRows, shufflePairs, surveyRows } from '../items'

export function mount(root: HTMLElement) {
  definePyramidChart()
  let data = surveyRows
  const el = document.createElement('us-pyramid-chart') as PyramidChartElement
  const apply = () => {
    el.data = data
    el.left = 'Disagree'
    el.right = 'Agree'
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
    data = shufflePairs(data)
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
  scene.innerHTML = "<div class=\"scene-chart-head\"><span><small>How do you rate us?</small><b>277 agree</b></span><span class=\"scene-range\">Survey, 388 answers</span></div><i data-demo-here></i>"
  scene.querySelector('[data-demo-here]')!.replaceWith(node)
  root.append(scene)
}
