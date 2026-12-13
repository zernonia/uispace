import { defineComponent, el, slot } from '../../spec.mjs'

export default defineComponent({
  name: 'Lighthouse',
  slug: 'lighthouse',
  description: 'A striped lighthouse on a rock at night, its beam sweeping through sea spray over a rolling sea; the pointer turns the view and a click flashes the lamp.',
  controller: { create: 'createLighthouse', from: '@uispace/pro/lighthouse', types: [] },
  props: [
    // Up to three CSS colours; default the theme's primary and two partners.
    { name: 'colors', type: 'string[]', sync: 'setColors', optional: true },
    // 1 is the designed pace; 0 holds still (the pointer still answers).
    { name: 'speed', type: 'number', sync: 'setSpeed', optional: true },
  ],
  events: [],
  slots: [{ name: 'default' }],
  mount: 'root',
  template: el('div', { 'data-slot': 'lighthouse', ref: 'root' }, [
    el('canvas', { 'data-slot': 'lighthouse-canvas', 'aria-hidden': 'true' }),
    el('div', { 'data-slot': 'lighthouse-content' }, [slot('default', null)]),
  ]),
  demo: { content: '<strong class="pro-label">Signal the ships</strong>' },
})
