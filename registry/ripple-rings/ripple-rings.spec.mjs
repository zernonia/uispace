import { defineComponent, el, slot } from '../spec.mjs'

export default defineComponent({
  name: 'RippleRings',
  slug: 'ripple-rings',
  description: 'A dark pool where every click drops a stone; rings spread, cross and catch the light.',
  controller: { create: 'createRippleRings', from: '@uispace/scenes/ripple-rings', types: [] },
  props: [
    // Up to three CSS colours; default the theme's primary and two partners.
    { name: 'colors', type: 'string[]', sync: 'setColors', optional: true },
    // 1 is the designed pace; 0 holds still (the pointer still answers).
    { name: 'speed', type: 'number', sync: 'setSpeed', optional: true },
  ],
  events: [],
  slots: [{ name: 'default' }],
  mount: 'root',
  template: el('div', { 'data-slot': 'ripple-rings', ref: 'root' }, [
    el('canvas', { 'data-slot': 'ripple-rings-canvas', 'aria-hidden': 'true' }),
    el('div', { 'data-slot': 'ripple-rings-content' }, [slot('default', null)]),
  ]),
  demo: { content: '<strong class="scene-label">Click the water</strong>' },
})
