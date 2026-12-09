import { defineComponent, el, slot } from '../../spec.mjs'

export default defineComponent({
  name: 'LavaLamp',
  slug: 'lava-lamp',
  description: 'A retro lava lamp whose glowing wax rises, stretches and sinks inside the glass; the pointer warms it and a click sends up a big blob.',
  controller: { create: 'createLavaLamp', from: '@uiverse/pro/lava-lamp', types: [] },
  props: [
    // Up to three CSS colours; default the theme's primary and two partners.
    { name: 'colors', type: 'string[]', sync: 'setColors', optional: true },
    // 1 is the designed pace; 0 holds still (the pointer still answers).
    { name: 'speed', type: 'number', sync: 'setSpeed', optional: true },
  ],
  events: [],
  slots: [{ name: 'default' }],
  mount: 'root',
  template: el('div', { 'data-slot': 'lava-lamp', ref: 'root' }, [
    el('canvas', { 'data-slot': 'lava-lamp-canvas', 'aria-hidden': 'true' }),
    el('div', { 'data-slot': 'lava-lamp-content' }, [slot('default', null)]),
  ]),
  demo: { content: '<strong class="pro-label">Warm it up</strong>' },
})
