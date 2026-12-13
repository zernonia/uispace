import { defineComponent, el, slot } from '../../spec.mjs'

export default defineComponent({
  name: 'BirdFlock',
  slug: 'bird-flock',
  description: 'A murmuration of paper birds wheeling across a dusk sky; the flock chases the pointer and startles on a click.',
  controller: { create: 'createBirdFlock', from: '@uispace/pro/bird-flock', types: [] },
  props: [
    // Up to three CSS colours; default the theme's primary and two partners.
    { name: 'colors', type: 'string[]', sync: 'setColors', optional: true },
    // 1 is the designed pace; 0 holds still (the pointer still answers).
    { name: 'speed', type: 'number', sync: 'setSpeed', optional: true },
  ],
  events: [],
  slots: [{ name: 'default' }],
  mount: 'root',
  template: el('div', { 'data-slot': 'bird-flock', ref: 'root' }, [
    el('canvas', { 'data-slot': 'bird-flock-canvas', 'aria-hidden': 'true' }),
    el('div', { 'data-slot': 'bird-flock-content' }, [slot('default', null)]),
  ]),
  demo: { content: '<strong class="pro-label">Lead the flock</strong>' },
})
