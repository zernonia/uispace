import { defineComponent, el, slot } from '../spec.mjs'

export default defineComponent({
  name: 'Starfield',
  slug: 'starfield',
  description: 'Stars rushing past; the pointer steers, and holding it down engages warp.',
  controller: { create: 'createStarfield', from: '@uiverse/scenes/starfield', types: [] },
  // CSS colour; default the theme's primary.
  props: [{ name: 'color', type: 'string', sync: 'setColor', optional: true }],
  events: [],
  slots: [{ name: 'default' }],
  mount: 'root',
  template: el('div', { 'data-slot': 'starfield', ref: 'root' }, [
    el('canvas', { 'data-slot': 'starfield-canvas', 'aria-hidden': 'true' }),
    el('div', { 'data-slot': 'starfield-content' }, [slot('default', null)]),
  ]),
  demo: { content: '<strong class="scene-label">Hold to warp</strong>' },
})
