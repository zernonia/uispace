import { defineComponent, el, slot } from '../../spec.mjs'

export default defineComponent({
  name: 'Caustics',
  slug: 'caustics',
  description: 'The shifting web of light on a pool floor; the pointer drags a ripple through the water.',
  controller: { create: 'createCaustics', from: '@uispace/pro/caustics', types: [] },
  props: [
    // Up to three CSS colours; default the theme's primary and two partners.
    { name: 'colors', type: 'string[]', sync: 'setColors', optional: true },
    // 1 is the designed pace; 0 holds still (the pointer still answers).
    { name: 'speed', type: 'number', sync: 'setSpeed', optional: true },
  ],
  events: [],
  slots: [{ name: 'default' }],
  mount: 'root',
  template: el('div', { 'data-slot': 'caustics', ref: 'root' }, [
    el('canvas', { 'data-slot': 'caustics-canvas', 'aria-hidden': 'true' }),
    el('div', { 'data-slot': 'caustics-content' }, [slot('default', null)]),
  ]),
  demo: { content: '<strong class="pro-label">Drag a ripple</strong>' },
})
