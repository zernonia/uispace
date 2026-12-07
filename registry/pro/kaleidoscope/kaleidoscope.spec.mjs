import { defineComponent, el, slot } from '../../spec.mjs'

export default defineComponent({
  name: 'Kaleidoscope',
  slug: 'kaleidoscope',
  description: 'A pattern folded into mirrored wedges, always turning; the pointer zooms and turns, holding adds wedges.',
  controller: { create: 'createKaleidoscope', from: '@uiverse/pro/kaleidoscope', types: [] },
  props: [
    // Up to three CSS colours; default the theme's primary and two partners.
    { name: 'colors', type: 'string[]', sync: 'setColors', optional: true },
    // 1 is the designed pace; 0 holds still (the pointer still answers).
    { name: 'speed', type: 'number', sync: 'setSpeed', optional: true },
  ],
  events: [],
  slots: [{ name: 'default' }],
  mount: 'root',
  template: el('div', { 'data-slot': 'kaleidoscope', ref: 'root' }, [
    el('canvas', { 'data-slot': 'kaleidoscope-canvas', 'aria-hidden': 'true' }),
    el('div', { 'data-slot': 'kaleidoscope-content' }, [slot('default', null)]),
  ]),
  demo: { content: '<strong class="pro-label">Hold for more</strong>' },
})
