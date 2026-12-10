import { defineComponent, el, slot } from '../spec.mjs'

export default defineComponent({
  name: 'Lanterns',
  slug: 'lanterns',
  description: 'Paper sky lanterns rising through the night over a dark hill; they drift with the pointer’s breeze and a click lets more go.',
  controller: { create: 'createLanterns', from: '@uiverse/scenes/lanterns', types: [] },
  props: [
    // Up to three CSS colours; default the theme's primary and two partners.
    { name: 'colors', type: 'string[]', sync: 'setColors', optional: true },
    // 1 is the designed pace; 0 holds still (the pointer still answers).
    { name: 'speed', type: 'number', sync: 'setSpeed', optional: true },
  ],
  events: [],
  slots: [{ name: 'default' }],
  mount: 'root',
  template: el('div', { 'data-slot': 'lanterns', ref: 'root' }, [
    el('canvas', { 'data-slot': 'lanterns-canvas', 'aria-hidden': 'true' }),
    el('div', { 'data-slot': 'lanterns-content' }, [slot('default', null)]),
  ]),
  demo: { content: '<strong class="scene-label">Release a lantern</strong>' },
})
