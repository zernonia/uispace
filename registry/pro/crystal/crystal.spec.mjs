import { defineComponent, el, slot } from '../../spec.mjs'

export default defineComponent({
  name: 'Crystal',
  slug: 'crystal',
  description: 'A faceted gem splitting light into the theme colours inside a cage of glowing edges.',
  controller: { create: 'createCrystal', from: '@uiverse/pro/crystal', types: [] },
  props: [
    // Up to three CSS colours; default the theme's primary and two partners.
    { name: 'colors', type: 'string[]', sync: 'setColors', optional: true },
    // 1 is the designed pace; 0 holds still (the pointer still answers).
    { name: 'speed', type: 'number', sync: 'setSpeed', optional: true },
  ],
  events: [],
  slots: [{ name: 'default' }],
  mount: 'root',
  template: el('div', { 'data-slot': 'crystal', ref: 'root' }, [
    el('canvas', { 'data-slot': 'crystal-canvas', 'aria-hidden': 'true' }),
    el('div', { 'data-slot': 'crystal-content' }, [slot('default', null)]),
  ]),
  demo: { content: '<strong class="pro-label">Hold to spin</strong>' },
})
