import { defineComponent, el, slot } from '../../spec.mjs'

export default defineComponent({
  name: 'GlassCubes',
  slug: 'glass-cubes',
  description: 'Rounded glass cubes tumbling in studio light; they drift away from the pointer and scatter on a click.',
  controller: { create: 'createGlassCubes', from: '@uiverse/pro/glass-cubes', types: [] },
  props: [
    // Up to three CSS colours; default the theme's primary and two partners.
    { name: 'colors', type: 'string[]', sync: 'setColors', optional: true },
    // 1 is the designed pace; 0 holds still (the pointer still answers).
    { name: 'speed', type: 'number', sync: 'setSpeed', optional: true },
  ],
  events: [],
  slots: [{ name: 'default' }],
  mount: 'root',
  template: el('div', { 'data-slot': 'glass-cubes', ref: 'root' }, [
    el('canvas', { 'data-slot': 'glass-cubes-canvas', 'aria-hidden': 'true' }),
    el('div', { 'data-slot': 'glass-cubes-content' }, [slot('default', null)]),
  ]),
  demo: { content: '<strong class="pro-label">Scatter the glass</strong>' },
})
