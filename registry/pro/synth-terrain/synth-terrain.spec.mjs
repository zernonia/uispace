import { defineComponent, el, slot } from '../../spec.mjs'

export default defineComponent({
  name: 'SynthTerrain',
  slug: 'synth-terrain',
  description: 'An endless wireframe landscape rolling toward a striped sun; the pointer steers, holding speeds up.',
  controller: { create: 'createSynthTerrain', from: '@uispace/pro/synth-terrain', types: [] },
  props: [
    // Up to three CSS colours; default the theme's primary and two partners.
    { name: 'colors', type: 'string[]', sync: 'setColors', optional: true },
    // 1 is the designed pace; 0 holds still (the pointer still answers).
    { name: 'speed', type: 'number', sync: 'setSpeed', optional: true },
  ],
  events: [],
  slots: [{ name: 'default' }],
  mount: 'root',
  template: el('div', { 'data-slot': 'synth-terrain', ref: 'root' }, [
    el('canvas', { 'data-slot': 'synth-terrain-canvas', 'aria-hidden': 'true' }),
    el('div', { 'data-slot': 'synth-terrain-content' }, [slot('default', null)]),
  ]),
  demo: { content: '<strong class="pro-label">Hold to speed up</strong>' },
})
