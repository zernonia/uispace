import { defineComponent, el, slot } from '../../spec.mjs'

export default defineComponent({
  name: 'Truchet',
  slug: 'truchet',
  description: 'A woven maze of arcs whose tiles keep turning to rewire the paths; tiles turn as the pointer passes.',
  controller: { create: 'createTruchet', from: '@uispace/pro/truchet', types: [] },
  props: [
    // Up to three CSS colours; default the theme's primary and two partners.
    { name: 'colors', type: 'string[]', sync: 'setColors', optional: true },
    // 1 is the designed pace; 0 holds still (the pointer still answers).
    { name: 'speed', type: 'number', sync: 'setSpeed', optional: true },
  ],
  events: [],
  slots: [{ name: 'default' }],
  mount: 'root',
  template: el('div', { 'data-slot': 'truchet', ref: 'root' }, [
    el('canvas', { 'data-slot': 'truchet-canvas', 'aria-hidden': 'true' }),
    el('div', { 'data-slot': 'truchet-content' }, [slot('default', null)]),
  ]),
  demo: { content: '<strong class="pro-label">Rewire the maze</strong>' },
})
