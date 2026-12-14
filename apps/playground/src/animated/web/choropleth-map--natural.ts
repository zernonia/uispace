// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineChoroplethMap, type ChoroplethMapElement } from '@registry/web/choropleth-map'
import { worldAtlas, lifeExpectancy, lifeExpectancyLater, wholeNumber } from '../items'

export function mount(root: HTMLElement) {
  defineChoroplethMap()
  let data = lifeExpectancy
  const el = document.createElement('us-choropleth-map') as ChoroplethMapElement
  const apply = () => {
    el.geo = worldAtlas
    el.data = data
    el.label = 'Years'
    el.format = wholeNumber
    el.projection = 'natural-earth'
    el.steps = 3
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
    data = data[0].value === lifeExpectancy[0].value ? lifeExpectancyLater : lifeExpectancy
    apply()
  })
  row.append(b0)
  stack.append(el, row)
  place(root, stack)
}

// The demo's scene: static markup around the component.
function place(root: HTMLElement, node: HTMLElement) {
  const scene = document.createElement('div')
  scene.className = "demo-scene scene-map"
  scene.innerHTML = "<div class=\"scene-chart-head\"><span><small>Life expectancy at birth</small><b>73.4 years</b></span><span class=\"scene-range\">Three bands</span></div><i data-demo-here></i>"
  scene.querySelector('[data-demo-here]')!.replaceWith(node)
  root.append(scene)
}
