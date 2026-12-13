import { defineComponent, el, slot } from '../spec.mjs'

export default defineComponent({
  name: 'Halftone',
  slug: 'halftone',
  description: 'Print-style dots whose size follows a slow gradient and swells into a lens around the pointer.',
  controller: { create: 'createHalftone', from: '@uispace/scenes/halftone', types: [] },
  // CSS colour; default the theme's primary.
  props: [{ name: 'color', type: 'string', sync: 'setColor', optional: true }],
  events: [],
  slots: [{ name: 'default' }],
  mount: 'root',
  template: el('div', { 'data-slot': 'halftone', ref: 'root' }, [
    el('canvas', { 'data-slot': 'halftone-canvas', 'aria-hidden': 'true' }),
    el('div', { 'data-slot': 'halftone-content' }, [slot('default', null)]),
  ]),
  demo: { content: '<strong class="scene-label">Halftone</strong>' },
})
