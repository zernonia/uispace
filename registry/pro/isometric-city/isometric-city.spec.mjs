import { defineComponent, el, slot } from '../../spec.mjs'

export default defineComponent({
  name: 'IsometricCity',
  slug: 'isometric-city',
  description: 'A block of towers whose windows light up at dusk, turning slowly; the pointer turns it and a click sends a wave of lights.',
  controller: { create: 'createIsometricCity', from: '@uiverse/pro/isometric-city', types: [] },
  props: [
    // Up to three CSS colours; default the theme's primary and two partners.
    { name: 'colors', type: 'string[]', sync: 'setColors', optional: true },
    // 1 is the designed pace; 0 holds still (the pointer still answers).
    { name: 'speed', type: 'number', sync: 'setSpeed', optional: true },
  ],
  events: [],
  slots: [{ name: 'default' }],
  mount: 'root',
  template: el('div', { 'data-slot': 'isometric-city', ref: 'root' }, [
    el('canvas', { 'data-slot': 'isometric-city-canvas', 'aria-hidden': 'true' }),
    el('div', { 'data-slot': 'isometric-city-content' }, [slot('default', null)]),
  ]),
  demo: { content: '<strong class="pro-label">Light up the city</strong>' },
})
