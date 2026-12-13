import { defineComponent, el, slot } from '../../spec.mjs'

export default defineComponent({
  name: 'Flames',
  slug: 'flames',
  description: 'A fire licking up from the bottom edge to a white-hot core; it leans toward the pointer, holding stokes it.',
  controller: { create: 'createFlames', from: '@uispace/pro/flames', types: [] },
  props: [
    // Up to three CSS colours; default the theme's primary and two partners.
    { name: 'colors', type: 'string[]', sync: 'setColors', optional: true },
    // 1 is the designed pace; 0 holds still (the pointer still answers).
    { name: 'speed', type: 'number', sync: 'setSpeed', optional: true },
  ],
  events: [],
  slots: [{ name: 'default' }],
  mount: 'root',
  template: el('div', { 'data-slot': 'flames', ref: 'root' }, [
    el('canvas', { 'data-slot': 'flames-canvas', 'aria-hidden': 'true' }),
    el('div', { 'data-slot': 'flames-content' }, [slot('default', null)]),
  ]),
  demo: { content: '<strong class="pro-label">Hold to stoke</strong>' },
})
