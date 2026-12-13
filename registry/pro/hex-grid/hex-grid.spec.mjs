import { defineComponent, el, slot } from '../../spec.mjs'

export default defineComponent({
  name: 'HexGrid',
  slug: 'hex-grid',
  description: 'A honeycomb lighting up in slow waves; cells glow near the pointer and a click sends a shockwave.',
  controller: { create: 'createHexGrid', from: '@uispace/pro/hex-grid', types: [] },
  props: [
    // Up to three CSS colours; default the theme's primary and two partners.
    { name: 'colors', type: 'string[]', sync: 'setColors', optional: true },
    // 1 is the designed pace; 0 holds still (the pointer still answers).
    { name: 'speed', type: 'number', sync: 'setSpeed', optional: true },
  ],
  events: [],
  slots: [{ name: 'default' }],
  mount: 'root',
  template: el('div', { 'data-slot': 'hex-grid', ref: 'root' }, [
    el('canvas', { 'data-slot': 'hex-grid-canvas', 'aria-hidden': 'true' }),
    el('div', { 'data-slot': 'hex-grid-content' }, [slot('default', null)]),
  ]),
  demo: { content: '<strong class="pro-label">Click a cell</strong>' },
})
