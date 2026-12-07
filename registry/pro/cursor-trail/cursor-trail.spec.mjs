import { defineComponent, el, slot } from '../../spec.mjs'

export default defineComponent({
  name: 'CursorTrail',
  slug: 'cursor-trail',
  description: 'A glowing ribbon of light that follows the pointer and fades behind it.',
  controller: { create: 'createCursorTrail', from: '@uiverse/pro/cursor-trail', types: [] },
  // CSS colour; default the theme's primary.
  props: [{ name: 'color', type: 'string', sync: 'setColor', optional: true }],
  events: [],
  slots: [{ name: 'default' }],
  mount: 'root',
  template: el('div', { 'data-slot': 'cursor-trail', ref: 'root' }, [
    el('canvas', { 'data-slot': 'cursor-trail-canvas', 'aria-hidden': 'true' }),
    el('div', { 'data-slot': 'cursor-trail-content' }, [slot('default', null)]),
  ]),
  demo: { content: '<strong class="pro-label">Draw with the pointer</strong>' },
})
