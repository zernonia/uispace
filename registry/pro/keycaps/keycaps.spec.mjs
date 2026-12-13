import { defineComponent, el, slot } from '../../spec.mjs'

export default defineComponent({
  name: 'Keycaps',
  slug: 'keycaps',
  description: 'A slice of a mechanical keyboard whose keys sink under the pointer and spring back with glowing legends; a click ripples keypresses across it.',
  controller: { create: 'createKeycaps', from: '@uispace/pro/keycaps', types: [] },
  props: [
    // Up to three CSS colours; default the theme's primary and two partners.
    { name: 'colors', type: 'string[]', sync: 'setColors', optional: true },
    // 1 is the designed pace; 0 holds still (the pointer still answers).
    { name: 'speed', type: 'number', sync: 'setSpeed', optional: true },
  ],
  events: [],
  slots: [{ name: 'default' }],
  mount: 'root',
  template: el('div', { 'data-slot': 'keycaps', ref: 'root' }, [
    el('canvas', { 'data-slot': 'keycaps-canvas', 'aria-hidden': 'true' }),
    el('div', { 'data-slot': 'keycaps-content' }, [slot('default', null)]),
  ]),
  demo: { content: '<strong class="pro-label">Type something</strong>' },
})
