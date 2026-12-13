import { defineComponent, el, slot } from '../spec.mjs'

export default defineComponent({
  name: 'Aurora',
  slug: 'aurora',
  description: 'A WebGL background of slow, folded colour curtains that lean toward the pointer. Content sits on top.',
  controller: { create: 'createAurora', from: '@uispace/scenes/aurora', types: [] },
  props: [
    // Up to four CSS colours; default the theme's primary and two partners.
    { name: 'colors', type: 'string[]', sync: 'setColors', optional: true },
    // 1 drifts slowly; 0 holds still.
    { name: 'speed', type: 'number', sync: 'setSpeed', optional: true },
  ],
  events: [],
  slots: [{ name: 'default' }],
  mount: 'root',
  template: el('div', { 'data-slot': 'aurora', ref: 'root' }, [
    el('canvas', { 'data-slot': 'aurora-canvas', 'aria-hidden': 'true' }),
    el('div', { 'data-slot': 'aurora-content' }, [slot('default', null)]),
  ]),
})
