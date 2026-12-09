import { defineComponent, el, slot } from '../../spec.mjs'

export default defineComponent({
  name: 'Orrery',
  slug: 'orrery',
  description: 'A brass clockwork solar system with planets on arms turning around a glowing sun; the pointer tilts it and a click winds it up.',
  controller: { create: 'createOrrery', from: '@uiverse/pro/orrery', types: [] },
  props: [
    // Up to three CSS colours; default the theme's primary and two partners.
    { name: 'colors', type: 'string[]', sync: 'setColors', optional: true },
    // 1 is the designed pace; 0 holds still (the pointer still answers).
    { name: 'speed', type: 'number', sync: 'setSpeed', optional: true },
  ],
  events: [],
  slots: [{ name: 'default' }],
  mount: 'root',
  template: el('div', { 'data-slot': 'orrery', ref: 'root' }, [
    el('canvas', { 'data-slot': 'orrery-canvas', 'aria-hidden': 'true' }),
    el('div', { 'data-slot': 'orrery-content' }, [slot('default', null)]),
  ]),
  demo: { content: '<strong class="pro-label">Wind it up</strong>' },
})
