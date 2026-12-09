import { defineComponent, el, slot } from '../../spec.mjs'

export default defineComponent({
  name: 'ShatterSphere',
  slug: 'shatter-sphere',
  description: 'A faceted sphere that cracks into turning shards on a click and pulls itself back together; shards lift toward the pointer.',
  controller: { create: 'createShatterSphere', from: '@uiverse/pro/shatter-sphere', types: [] },
  props: [
    // Up to three CSS colours; default the theme's primary and two partners.
    { name: 'colors', type: 'string[]', sync: 'setColors', optional: true },
    // 1 is the designed pace; 0 holds still (the pointer still answers).
    { name: 'speed', type: 'number', sync: 'setSpeed', optional: true },
  ],
  events: [],
  slots: [{ name: 'default' }],
  mount: 'root',
  template: el('div', { 'data-slot': 'shatter-sphere', ref: 'root' }, [
    el('canvas', { 'data-slot': 'shatter-sphere-canvas', 'aria-hidden': 'true' }),
    el('div', { 'data-slot': 'shatter-sphere-content' }, [slot('default', null)]),
  ]),
  demo: { content: '<strong class="pro-label">Break it</strong>' },
})
