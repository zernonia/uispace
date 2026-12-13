import { defineComponent, el, slot } from '../../spec.mjs'

export default defineComponent({
  name: 'RingedPlanet',
  slug: 'ringed-planet',
  description: 'A banded gas giant with a wide ring of dust and ice; the pointer tilts the view and holding spins the rings faster.',
  controller: { create: 'createRingedPlanet', from: '@uispace/pro/ringed-planet', types: [] },
  props: [
    // Up to three CSS colours; default the theme's primary and two partners.
    { name: 'colors', type: 'string[]', sync: 'setColors', optional: true },
    // 1 is the designed pace; 0 holds still (the pointer still answers).
    { name: 'speed', type: 'number', sync: 'setSpeed', optional: true },
  ],
  events: [],
  slots: [{ name: 'default' }],
  mount: 'root',
  template: el('div', { 'data-slot': 'ringed-planet', ref: 'root' }, [
    el('canvas', { 'data-slot': 'ringed-planet-canvas', 'aria-hidden': 'true' }),
    el('div', { 'data-slot': 'ringed-planet-content' }, [slot('default', null)]),
  ]),
  demo: { content: '<strong class="pro-label">Tilt the rings</strong>' },
})
