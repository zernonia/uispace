import { defineComponent, el, slot } from '../../spec.mjs'

export default defineComponent({
  name: 'BarField',
  slug: 'bar-field',
  description: 'A city of glowing bars rising and falling in waves; bars swell under the pointer, holding makes them jump.',
  controller: { create: 'createBarField', from: '@uiverse/pro/bar-field', types: [] },
  props: [
    // Up to three CSS colours; default the theme's primary and two partners.
    { name: 'colors', type: 'string[]', sync: 'setColors', optional: true },
    // 1 is the designed pace; 0 holds still (the pointer still answers).
    { name: 'speed', type: 'number', sync: 'setSpeed', optional: true },
  ],
  events: [],
  slots: [{ name: 'default' }],
  mount: 'root',
  template: el('div', { 'data-slot': 'bar-field', ref: 'root' }, [
    el('canvas', { 'data-slot': 'bar-field-canvas', 'aria-hidden': 'true' }),
    el('div', { 'data-slot': 'bar-field-content' }, [slot('default', null)]),
  ]),
  demo: { content: '<strong class="pro-label">Hold to jump</strong>' },
})
