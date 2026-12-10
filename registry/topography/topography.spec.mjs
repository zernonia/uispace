import { defineComponent, el, slot } from '../spec.mjs'

export default defineComponent({
  name: 'Topography',
  slug: 'topography',
  description: 'An animated contour map with heavier index lines; the pointer raises a hill, holding raises it higher.',
  controller: { create: 'createTopography', from: '@uiverse/scenes/topography', types: [] },
  props: [
    // Up to three CSS colours; default the theme's primary and two partners.
    { name: 'colors', type: 'string[]', sync: 'setColors', optional: true },
    // 1 is the designed pace; 0 holds still (the pointer still answers).
    { name: 'speed', type: 'number', sync: 'setSpeed', optional: true },
  ],
  events: [],
  slots: [{ name: 'default' }],
  mount: 'root',
  template: el('div', { 'data-slot': 'topography', ref: 'root' }, [
    el('canvas', { 'data-slot': 'topography-canvas', 'aria-hidden': 'true' }),
    el('div', { 'data-slot': 'topography-content' }, [slot('default', null)]),
  ]),
  demo: { content: '<strong class="scene-label">Raise a hill</strong>' },
})
