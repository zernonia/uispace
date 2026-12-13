import { defineComponent, el, slot } from '../spec.mjs'

export default defineComponent({
  name: 'Bubbles',
  slug: 'bubbles',
  description: 'Soap bubbles rising and swaying, their films swirling with colour; click one to pop it.',
  controller: { create: 'createBubbles', from: '@uispace/scenes/bubbles', types: [] },
  props: [
    // Up to three CSS colours; default the theme's primary and two partners.
    { name: 'colors', type: 'string[]', sync: 'setColors', optional: true },
    // 1 is the designed pace; 0 holds still (the pointer still answers).
    { name: 'speed', type: 'number', sync: 'setSpeed', optional: true },
  ],
  events: [],
  slots: [{ name: 'default' }],
  mount: 'root',
  template: el('div', { 'data-slot': 'bubbles', ref: 'root' }, [
    el('canvas', { 'data-slot': 'bubbles-canvas', 'aria-hidden': 'true' }),
    el('div', { 'data-slot': 'bubbles-content' }, [slot('default', null)]),
  ]),
  demo: { content: '<strong class="scene-label">Pop a bubble</strong>' },
})
