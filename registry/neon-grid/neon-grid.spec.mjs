import { defineComponent, el, slot } from '../spec.mjs'

export default defineComponent({
  name: 'NeonGrid',
  slug: 'neon-grid',
  description: 'A glowing floor grid to the horizon; it lights up near the pointer and a click sends a ring across it.',
  controller: { create: 'createNeonGrid', from: '@uiverse/scenes/neon-grid', types: [] },
  props: [
    // Up to three CSS colours; default the theme's primary and two partners.
    { name: 'colors', type: 'string[]', sync: 'setColors', optional: true },
    // 1 is the designed pace; 0 holds still (the pointer still answers).
    { name: 'speed', type: 'number', sync: 'setSpeed', optional: true },
  ],
  events: [],
  slots: [{ name: 'default' }],
  mount: 'root',
  template: el('div', { 'data-slot': 'neon-grid', ref: 'root' }, [
    el('canvas', { 'data-slot': 'neon-grid-canvas', 'aria-hidden': 'true' }),
    el('div', { 'data-slot': 'neon-grid-content' }, [slot('default', null)]),
  ]),
  demo: { content: '<strong class="scene-label">Click the floor</strong>' },
})
