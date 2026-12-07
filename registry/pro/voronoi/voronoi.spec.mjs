import { defineComponent, el, slot } from '../../spec.mjs'

export default defineComponent({
  name: 'Voronoi',
  slug: 'voronoi',
  description: 'Living cells with glowing seams; the cell under the pointer lights up, holding makes them shiver.',
  controller: { create: 'createVoronoi', from: '@uiverse/pro/voronoi', types: [] },
  props: [
    // Up to three CSS colours; default the theme's primary and two partners.
    { name: 'colors', type: 'string[]', sync: 'setColors', optional: true },
    // 1 is the designed pace; 0 holds still (the pointer still answers).
    { name: 'speed', type: 'number', sync: 'setSpeed', optional: true },
  ],
  events: [],
  slots: [{ name: 'default' }],
  mount: 'root',
  template: el('div', { 'data-slot': 'voronoi', ref: 'root' }, [
    el('canvas', { 'data-slot': 'voronoi-canvas', 'aria-hidden': 'true' }),
    el('div', { 'data-slot': 'voronoi-content' }, [slot('default', null)]),
  ]),
  demo: { content: '<strong class="pro-label">Find a cell</strong>' },
})
