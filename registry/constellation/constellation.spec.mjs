import { defineComponent, el, slot } from '../spec.mjs'

export default defineComponent({
  name: 'Constellation',
  slug: 'constellation',
  description: 'Stars drifting in depth, linked by faint lines when close; stars near the pointer light up and a click sends a pulse.',
  controller: { create: 'createConstellation', from: '@uispace/scenes/constellation', types: [] },
  props: [
    // Up to three CSS colours; default the theme's primary and two partners.
    { name: 'colors', type: 'string[]', sync: 'setColors', optional: true },
    // 1 is the designed pace; 0 holds still (the pointer still answers).
    { name: 'speed', type: 'number', sync: 'setSpeed', optional: true },
  ],
  events: [],
  slots: [{ name: 'default' }],
  mount: 'root',
  template: el('div', { 'data-slot': 'constellation', ref: 'root' }, [
    el('canvas', { 'data-slot': 'constellation-canvas', 'aria-hidden': 'true' }),
    el('div', { 'data-slot': 'constellation-content' }, [slot('default', null)]),
  ]),
  demo: { content: '<strong class="scene-label">Connect the stars</strong>' },
})
