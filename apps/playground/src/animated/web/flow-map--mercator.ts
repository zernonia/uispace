// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineFlowMap, type FlowMapElement } from '@registry/web/flow-map'
import { worldAtlas, airports, flights, flightsLater, wholeNumber } from '../items'

export function mount(root: HTMLElement) {
  defineFlowMap()
  let flows = flights
  const el = document.createElement('us-flow-map') as FlowMapElement
  const apply = () => {
    el.geo = worldAtlas
    el.points = airports
    el.flows = flows
    el.label = 'Seats a week (k)'
    el.format = wholeNumber
    el.projection = 'mercator'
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
    flows = flows[0].value === flights[0].value ? flightsLater : flights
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
  scene.innerHTML = "<div class=\"scene-chart-head\"><span><small>Weekly seats, thousands</small><b>Busiest routes</b></span><span class=\"scene-range\">Point at a city</span></div><i data-demo-here></i>"
  scene.querySelector('[data-demo-here]')!.replaceWith(node)
  root.append(scene)
}
