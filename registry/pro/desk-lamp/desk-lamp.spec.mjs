import { defineComponent, el, slot } from '../../spec.mjs'

export default defineComponent({
  name: 'DeskLamp',
  slug: 'desk-lamp',
  description: 'An articulated desk lamp that turns its head to watch the pointer, casting a warm pool of light on the desk; a click switches it off and on.',
  controller: { create: 'createDeskLamp', from: '@uispace/pro/desk-lamp', types: [] },
  props: [
    // Up to three CSS colours; default the theme's primary and two partners.
    { name: 'colors', type: 'string[]', sync: 'setColors', optional: true },
    // 1 is the designed pace; 0 holds still (the pointer still answers).
    { name: 'speed', type: 'number', sync: 'setSpeed', optional: true },
  ],
  events: [],
  slots: [{ name: 'default' }],
  mount: 'root',
  template: el('div', { 'data-slot': 'desk-lamp', ref: 'root' }, [
    el('canvas', { 'data-slot': 'desk-lamp-canvas', 'aria-hidden': 'true' }),
    el('div', { 'data-slot': 'desk-lamp-content' }, [slot('default', null)]),
  ]),
  demo: { content: '<strong class="pro-label">Point the lamp</strong>' },
})
