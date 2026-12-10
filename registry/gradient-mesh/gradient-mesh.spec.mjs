import { defineComponent, el, slot } from '../spec.mjs'

export default defineComponent({
  name: 'GradientMesh',
  slug: 'gradient-mesh',
  description: 'Soft blobs of the theme colours drifting and folding together with fine grain; one follows the pointer.',
  controller: { create: 'createGradientMesh', from: '@uiverse/scenes/gradient-mesh', types: [] },
  props: [
    // Up to three CSS colours; default the theme's primary and two partners.
    { name: 'colors', type: 'string[]', sync: 'setColors', optional: true },
    // 1 is the designed pace; 0 holds still (the pointer still answers).
    { name: 'speed', type: 'number', sync: 'setSpeed', optional: true },
  ],
  events: [],
  slots: [{ name: 'default' }],
  mount: 'root',
  template: el('div', { 'data-slot': 'gradient-mesh', ref: 'root' }, [
    el('canvas', { 'data-slot': 'gradient-mesh-canvas', 'aria-hidden': 'true' }),
    el('div', { 'data-slot': 'gradient-mesh-content' }, [slot('default', null)]),
  ]),
  demo: { content: '<strong class="scene-label">Move around</strong>' },
})
