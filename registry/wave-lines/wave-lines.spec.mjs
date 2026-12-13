import { defineComponent, el, slot } from '../spec.mjs'

export default defineComponent({
  name: 'WaveLines',
  slug: 'wave-lines',
  description: 'Rows of fine lines that undulate and bunch up around the pointer.',
  controller: { create: 'createWaveLines', from: '@uispace/scenes/wave-lines', types: [] },
  // CSS colour; default the theme's primary.
  props: [{ name: 'color', type: 'string', sync: 'setColor', optional: true }],
  events: [],
  slots: [{ name: 'default' }],
  mount: 'root',
  template: el('div', { 'data-slot': 'wave-lines', ref: 'root' }, [
    el('canvas', { 'data-slot': 'wave-lines-canvas', 'aria-hidden': 'true' }),
    el('div', { 'data-slot': 'wave-lines-content' }, [slot('default', null)]),
  ]),
  demo: { content: '<strong class="scene-label">Lines that listen</strong>' },
})
