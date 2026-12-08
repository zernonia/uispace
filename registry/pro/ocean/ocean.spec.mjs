import { defineComponent, el, slot } from '../../spec.mjs'

export default defineComponent({
  name: 'Ocean',
  slug: 'ocean',
  description: 'Open water at dusk with long swells and foam under a low sun; the pointer moves the sun, holding whips up the sea.',
  controller: { create: 'createOcean', from: '@uiverse/pro/ocean', types: [] },
  props: [
    // Up to three CSS colours; default the theme's primary and two partners.
    { name: 'colors', type: 'string[]', sync: 'setColors', optional: true },
    // 1 is the designed pace; 0 holds still (the pointer still answers).
    { name: 'speed', type: 'number', sync: 'setSpeed', optional: true },
  ],
  events: [],
  slots: [{ name: 'default' }],
  mount: 'root',
  template: el('div', { 'data-slot': 'ocean', ref: 'root' }, [
    el('canvas', { 'data-slot': 'ocean-canvas', 'aria-hidden': 'true' }),
    el('div', { 'data-slot': 'ocean-content' }, [slot('default', null)]),
  ]),
  demo: { content: '<strong class="pro-label">Hold for a storm</strong>' },
})
