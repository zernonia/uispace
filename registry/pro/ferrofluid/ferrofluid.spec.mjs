import { defineComponent, el, slot } from '../../spec.mjs'

export default defineComponent({
  name: 'Ferrofluid',
  slug: 'ferrofluid',
  description: 'A glossy drop of magnetic fluid growing spikes toward the pointer; holding pulls harder.',
  controller: { create: 'createFerrofluid', from: '@uispace/pro/ferrofluid', types: [] },
  props: [
    // Up to three CSS colours; default the theme's primary and two partners.
    { name: 'colors', type: 'string[]', sync: 'setColors', optional: true },
    // 1 is the designed pace; 0 holds still (the pointer still answers).
    { name: 'speed', type: 'number', sync: 'setSpeed', optional: true },
  ],
  events: [],
  slots: [{ name: 'default' }],
  mount: 'root',
  template: el('div', { 'data-slot': 'ferrofluid', ref: 'root' }, [
    el('canvas', { 'data-slot': 'ferrofluid-canvas', 'aria-hidden': 'true' }),
    el('div', { 'data-slot': 'ferrofluid-content' }, [slot('default', null)]),
  ]),
  demo: { content: '<strong class="pro-label">Bring the magnet</strong>' },
})
