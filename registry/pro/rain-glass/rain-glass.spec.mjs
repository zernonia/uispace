import { defineComponent, el, slot } from '../../spec.mjs'

export default defineComponent({
  name: 'RainGlass',
  slug: 'rain-glass',
  description: 'Raindrops sliding down a misted window over blurred city lights; the pointer wipes the mist away.',
  controller: { create: 'createRainGlass', from: '@uiverse/pro/rain-glass', types: [] },
  props: [
    // Up to three CSS colours; default the theme's primary and two partners.
    { name: 'colors', type: 'string[]', sync: 'setColors', optional: true },
    // 1 is the designed pace; 0 holds still (the pointer still answers).
    { name: 'speed', type: 'number', sync: 'setSpeed', optional: true },
  ],
  events: [],
  slots: [{ name: 'default' }],
  mount: 'root',
  template: el('div', { 'data-slot': 'rain-glass', ref: 'root' }, [
    el('canvas', { 'data-slot': 'rain-glass-canvas', 'aria-hidden': 'true' }),
    el('div', { 'data-slot': 'rain-glass-content' }, [slot('default', null)]),
  ]),
  demo: { content: '<strong class="pro-label">Wipe the glass</strong>' },
})
