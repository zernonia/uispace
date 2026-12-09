import { defineComponent, el, slot } from '../../spec.mjs'

export default defineComponent({
  name: 'ClothFlag',
  slug: 'cloth-flag',
  description: 'A silk banner pinned to its pole, rippling in a wind the pointer sets; holding down gusts.',
  controller: { create: 'createClothFlag', from: '@uiverse/pro/cloth-flag', types: [] },
  props: [
    // Up to three CSS colours; default the theme's primary and two partners.
    { name: 'colors', type: 'string[]', sync: 'setColors', optional: true },
    // 1 is the designed pace; 0 holds still (the pointer still answers).
    { name: 'speed', type: 'number', sync: 'setSpeed', optional: true },
  ],
  events: [],
  slots: [{ name: 'default' }],
  mount: 'root',
  template: el('div', { 'data-slot': 'cloth-flag', ref: 'root' }, [
    el('canvas', { 'data-slot': 'cloth-flag-canvas', 'aria-hidden': 'true' }),
    el('div', { 'data-slot': 'cloth-flag-content' }, [slot('default', null)]),
  ]),
  demo: { content: '<strong class="pro-label">Raise the wind</strong>' },
})
