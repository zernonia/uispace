import { defineComponent, el, slot } from '../../spec.mjs'

export default defineComponent({
  name: 'SnowGlobe',
  slug: 'snow-globe',
  description: 'A glass globe around a tiny winter forest with snow drifting down; click to shake it and watch the snow settle.',
  controller: { create: 'createSnowGlobe', from: '@uispace/pro/snow-globe', types: [] },
  props: [
    // Up to three CSS colours; default the theme's primary and two partners.
    { name: 'colors', type: 'string[]', sync: 'setColors', optional: true },
    // 1 is the designed pace; 0 holds still (the pointer still answers).
    { name: 'speed', type: 'number', sync: 'setSpeed', optional: true },
  ],
  events: [],
  slots: [{ name: 'default' }],
  mount: 'root',
  template: el('div', { 'data-slot': 'snow-globe', ref: 'root' }, [
    el('canvas', { 'data-slot': 'snow-globe-canvas', 'aria-hidden': 'true' }),
    el('div', { 'data-slot': 'snow-globe-content' }, [slot('default', null)]),
  ]),
  demo: { content: '<strong class="pro-label">Shake it</strong>' },
})
