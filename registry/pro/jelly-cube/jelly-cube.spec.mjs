import { defineComponent, el, slot } from '../../spec.mjs'

export default defineComponent({
  name: 'JellyCube',
  slug: 'jelly-cube',
  description: 'A translucent gummy cube that dents where pressed and jiggles back into shape when let go.',
  controller: { create: 'createJellyCube', from: '@uispace/pro/jelly-cube', types: [] },
  props: [
    // Up to three CSS colours; default the theme's primary and two partners.
    { name: 'colors', type: 'string[]', sync: 'setColors', optional: true },
    // 1 is the designed pace; 0 holds still (the pointer still answers).
    { name: 'speed', type: 'number', sync: 'setSpeed', optional: true },
  ],
  events: [],
  slots: [{ name: 'default' }],
  mount: 'root',
  template: el('div', { 'data-slot': 'jelly-cube', ref: 'root' }, [
    el('canvas', { 'data-slot': 'jelly-cube-canvas', 'aria-hidden': 'true' }),
    el('div', { 'data-slot': 'jelly-cube-content' }, [slot('default', null)]),
  ]),
  demo: { content: '<strong class="pro-label">Poke the jelly</strong>' },
})
