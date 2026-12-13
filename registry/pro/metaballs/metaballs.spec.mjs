import { defineComponent, el, slot } from '../../spec.mjs'

export default defineComponent({
  name: 'Metaballs',
  slug: 'metaballs',
  description: 'A WebGL background of liquid blobs that drift and merge; one follows the pointer and pulls the rest in.',
  controller: { create: 'createMetaballs', from: '@uispace/pro/metaballs', types: [] },
  props: [{ name: 'colors', type: 'string[]', sync: 'setColors', optional: true }],
  events: [],
  slots: [{ name: 'default' }],
  mount: 'root',
  template: el('div', { 'data-slot': 'metaballs', ref: 'root' }, [
    el('canvas', { 'data-slot': 'metaballs-canvas', 'aria-hidden': 'true' }),
    el('div', { 'data-slot': 'metaballs-content' }, [slot('default', null)]),
  ]),
  demo: { content: '<strong class="pro-label">Move through me</strong>' },
})
