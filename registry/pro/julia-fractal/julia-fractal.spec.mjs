import { defineComponent, el, slot } from '../../spec.mjs'

export default defineComponent({
  name: 'JuliaFractal',
  slug: 'julia-fractal',
  description: 'An endlessly shifting Julia set; the pointer sets its constant and holding zooms in.',
  controller: { create: 'createJuliaFractal', from: '@uispace/pro/julia-fractal', types: [] },
  props: [
    // Up to three CSS colours; default the theme's primary and two partners.
    { name: 'colors', type: 'string[]', sync: 'setColors', optional: true },
    // 1 is the designed pace; 0 holds still (the pointer still answers).
    { name: 'speed', type: 'number', sync: 'setSpeed', optional: true },
  ],
  events: [],
  slots: [{ name: 'default' }],
  mount: 'root',
  template: el('div', { 'data-slot': 'julia-fractal', ref: 'root' }, [
    el('canvas', { 'data-slot': 'julia-fractal-canvas', 'aria-hidden': 'true' }),
    el('div', { 'data-slot': 'julia-fractal-content' }, [slot('default', null)]),
  ]),
  demo: { content: '<strong class="pro-label">Reshape the set</strong>' },
})
