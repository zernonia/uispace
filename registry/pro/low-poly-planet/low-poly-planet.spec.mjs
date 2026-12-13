import { defineComponent, el, slot } from '../../spec.mjs'

export default defineComponent({
  name: 'LowPolyPlanet',
  slug: 'low-poly-planet',
  description: 'A faceted little world with seas, peaks, clouds and an atmosphere; the pointer turns it, holding spins it.',
  controller: { create: 'createLowPolyPlanet', from: '@uispace/pro/low-poly-planet', types: [] },
  props: [
    // Up to three CSS colours; default the theme's primary and two partners.
    { name: 'colors', type: 'string[]', sync: 'setColors', optional: true },
    // 1 is the designed pace; 0 holds still (the pointer still answers).
    { name: 'speed', type: 'number', sync: 'setSpeed', optional: true },
  ],
  events: [],
  slots: [{ name: 'default' }],
  mount: 'root',
  template: el('div', { 'data-slot': 'low-poly-planet', ref: 'root' }, [
    el('canvas', { 'data-slot': 'low-poly-planet-canvas', 'aria-hidden': 'true' }),
    el('div', { 'data-slot': 'low-poly-planet-content' }, [slot('default', null)]),
  ]),
  demo: { content: '<strong class="pro-label">Turn the world</strong>' },
})
