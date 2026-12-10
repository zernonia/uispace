import { defineComponent, el, slot } from '../spec.mjs'

export default defineComponent({
  name: 'Galaxy',
  slug: 'galaxy',
  description: 'A spiral galaxy of glowing stars, inner ones orbiting faster; the pointer tilts the disc.',
  controller: { create: 'createGalaxy', from: '@uiverse/scenes/galaxy', types: [] },
  props: [
    // Up to three CSS colours; default the theme's primary and two partners.
    { name: 'colors', type: 'string[]', sync: 'setColors', optional: true },
    // 1 is the designed pace; 0 holds still (the pointer still answers).
    { name: 'speed', type: 'number', sync: 'setSpeed', optional: true },
  ],
  events: [],
  slots: [{ name: 'default' }],
  mount: 'root',
  template: el('div', { 'data-slot': 'galaxy', ref: 'root' }, [
    el('canvas', { 'data-slot': 'galaxy-canvas', 'aria-hidden': 'true' }),
    el('div', { 'data-slot': 'galaxy-content' }, [slot('default', null)]),
  ]),
  demo: { content: '<strong class="scene-label">Tilt the disc</strong>' },
})
