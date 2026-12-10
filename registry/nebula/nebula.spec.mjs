import { defineComponent, el, slot } from '../spec.mjs'

export default defineComponent({
  name: 'Nebula',
  slug: 'nebula',
  description: 'Layered clouds of glowing gas over a star field with pointer parallax; holding lights a new star.',
  controller: { create: 'createNebula', from: '@uiverse/scenes/nebula', types: [] },
  props: [
    // Up to three CSS colours; default the theme's primary and two partners.
    { name: 'colors', type: 'string[]', sync: 'setColors', optional: true },
    // 1 is the designed pace; 0 holds still (the pointer still answers).
    { name: 'speed', type: 'number', sync: 'setSpeed', optional: true },
  ],
  events: [],
  slots: [{ name: 'default' }],
  mount: 'root',
  template: el('div', { 'data-slot': 'nebula', ref: 'root' }, [
    el('canvas', { 'data-slot': 'nebula-canvas', 'aria-hidden': 'true' }),
    el('div', { 'data-slot': 'nebula-content' }, [slot('default', null)]),
  ]),
  demo: { content: '<strong class="scene-label">Hold for a star</strong>' },
})
