import { defineComponent, el, slot } from '../../spec.mjs'

export default defineComponent({
  name: 'DitherGradient',
  slug: 'dither-gradient',
  description: 'A glowing gradient through an 8x8 ordered dither in retro pixels; the pointer is a spotlight.',
  controller: { create: 'createDitherGradient', from: '@uispace/pro/dither-gradient', types: [] },
  props: [
    // Up to three CSS colours; default the theme's primary and two partners.
    { name: 'colors', type: 'string[]', sync: 'setColors', optional: true },
    // 1 is the designed pace; 0 holds still (the pointer still answers).
    { name: 'speed', type: 'number', sync: 'setSpeed', optional: true },
  ],
  events: [],
  slots: [{ name: 'default' }],
  mount: 'root',
  template: el('div', { 'data-slot': 'dither-gradient', ref: 'root' }, [
    el('canvas', { 'data-slot': 'dither-gradient-canvas', 'aria-hidden': 'true' }),
    el('div', { 'data-slot': 'dither-gradient-content' }, [slot('default', null)]),
  ]),
  demo: { content: '<strong class="pro-label">Shine a light</strong>' },
})
