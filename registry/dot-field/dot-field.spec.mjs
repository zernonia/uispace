import { defineComponent, el, slot } from '../spec.mjs'

export default defineComponent({
  name: 'DotField',
  slug: 'dot-field',
  description: 'A WebGL grid of dots that swells around the pointer; a click sends a ripple rolling across it.',
  controller: { create: 'createDotField', from: '@uispace/scenes/dot-field', types: [] },
  props: [{ name: 'color', type: 'string', sync: 'setColor', optional: true }],
  events: [],
  slots: [{ name: 'default' }],
  mount: 'root',
  template: el('div', { 'data-slot': 'dot-field', ref: 'root' }, [
    el('canvas', { 'data-slot': 'dot-field-canvas', 'aria-hidden': 'true' }),
    el('div', { 'data-slot': 'dot-field-content' }, [slot('default', null)]),
  ]),
  demo: { content: '<strong class="scene-label">Click anywhere</strong>' },
})
