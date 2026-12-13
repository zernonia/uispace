import { defineComponent, el, slot } from '../../spec.mjs'

export default defineComponent({
  name: 'PuzzleCube',
  slug: 'puzzle-cube',
  description: 'A 3×3 twisty cube turning one layer at a time on its own; the pointer turns the cube and a click twists faster.',
  controller: { create: 'createPuzzleCube', from: '@uispace/pro/puzzle-cube', types: [] },
  props: [
    // Up to three CSS colours; default the theme's primary and two partners.
    { name: 'colors', type: 'string[]', sync: 'setColors', optional: true },
    // 1 is the designed pace; 0 holds still (the pointer still answers).
    { name: 'speed', type: 'number', sync: 'setSpeed', optional: true },
  ],
  events: [],
  slots: [{ name: 'default' }],
  mount: 'root',
  template: el('div', { 'data-slot': 'puzzle-cube', ref: 'root' }, [
    el('canvas', { 'data-slot': 'puzzle-cube-canvas', 'aria-hidden': 'true' }),
    el('div', { 'data-slot': 'puzzle-cube-content' }, [slot('default', null)]),
  ]),
  demo: { content: '<strong class="pro-label">Twist it</strong>' },
})
