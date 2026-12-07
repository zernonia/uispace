import { defineComponent, el, slot } from '../../spec.mjs'

export default defineComponent({
  name: 'ParticleMorph',
  slug: 'particle-morph',
  description: 'Thousands of particles flowing between a sphere, torus, helix and cube; click for the next shape.',
  controller: { create: 'createParticleMorph', from: '@uiverse/pro/particle-morph', types: [] },
  props: [
    // Up to three CSS colours; default the theme's primary and two partners.
    { name: 'colors', type: 'string[]', sync: 'setColors', optional: true },
    // 1 is the designed pace; 0 holds still (the pointer still answers).
    { name: 'speed', type: 'number', sync: 'setSpeed', optional: true },
  ],
  events: [],
  slots: [{ name: 'default' }],
  mount: 'root',
  template: el('div', { 'data-slot': 'particle-morph', ref: 'root' }, [
    el('canvas', { 'data-slot': 'particle-morph-canvas', 'aria-hidden': 'true' }),
    el('div', { 'data-slot': 'particle-morph-content' }, [slot('default', null)]),
  ]),
  demo: { content: '<strong class="pro-label">Click to morph</strong>' },
})
