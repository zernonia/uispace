import { defineComponent, el, slot } from '../spec.mjs'

export default defineComponent({
  name: 'SandDunes',
  slug: 'sand-dunes',
  description: 'Rolling dunes at golden hour with sand streaming off the crests as the camera glides over them; the pointer steers and holding lifts the wind.',
  controller: { create: 'createSandDunes', from: '@uispace/scenes/sand-dunes', types: [] },
  props: [
    // Up to three CSS colours; default the theme's primary and two partners.
    { name: 'colors', type: 'string[]', sync: 'setColors', optional: true },
    // 1 is the designed pace; 0 holds still (the pointer still answers).
    { name: 'speed', type: 'number', sync: 'setSpeed', optional: true },
  ],
  events: [],
  slots: [{ name: 'default' }],
  mount: 'root',
  template: el('div', { 'data-slot': 'sand-dunes', ref: 'root' }, [
    el('canvas', { 'data-slot': 'sand-dunes-canvas', 'aria-hidden': 'true' }),
    el('div', { 'data-slot': 'sand-dunes-content' }, [slot('default', null)]),
  ]),
  demo: { content: '<strong class="scene-label">Cross the dunes</strong>' },
})
