import { defineComponent, el, slot } from '../../spec.mjs'

export default defineComponent({
  name: 'NeonRings',
  slug: 'neon-rings',
  description: 'Glowing rings receding like a tunnel of light; the tunnel bends toward the pointer and a click sends a pulse down it.',
  controller: { create: 'createNeonRings', from: '@uiverse/pro/neon-rings', types: [] },
  props: [
    // Up to three CSS colours; default the theme's primary and two partners.
    { name: 'colors', type: 'string[]', sync: 'setColors', optional: true },
    // 1 is the designed pace; 0 holds still (the pointer still answers).
    { name: 'speed', type: 'number', sync: 'setSpeed', optional: true },
  ],
  events: [],
  slots: [{ name: 'default' }],
  mount: 'root',
  template: el('div', { 'data-slot': 'neon-rings', ref: 'root' }, [
    el('canvas', { 'data-slot': 'neon-rings-canvas', 'aria-hidden': 'true' }),
    el('div', { 'data-slot': 'neon-rings-content' }, [slot('default', null)]),
  ]),
  demo: { content: '<strong class="pro-label">Send a pulse</strong>' },
})
