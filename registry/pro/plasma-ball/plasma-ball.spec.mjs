import { defineComponent, el, slot } from '../../spec.mjs'

export default defineComponent({
  name: 'PlasmaBall',
  slug: 'plasma-ball',
  description: 'A glass globe of lightning tendrils; one reaches for the pointer and holding makes them crackle.',
  controller: { create: 'createPlasmaBall', from: '@uiverse/pro/plasma-ball', types: [] },
  props: [
    // Up to three CSS colours; default the theme's primary and two partners.
    { name: 'colors', type: 'string[]', sync: 'setColors', optional: true },
    // 1 is the designed pace; 0 holds still (the pointer still answers).
    { name: 'speed', type: 'number', sync: 'setSpeed', optional: true },
  ],
  events: [],
  slots: [{ name: 'default' }],
  mount: 'root',
  template: el('div', { 'data-slot': 'plasma-ball', ref: 'root' }, [
    el('canvas', { 'data-slot': 'plasma-ball-canvas', 'aria-hidden': 'true' }),
    el('div', { 'data-slot': 'plasma-ball-content' }, [slot('default', null)]),
  ]),
  demo: { content: '<strong class="pro-label">Touch the glass</strong>' },
})
