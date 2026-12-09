import { defineComponent, el, slot } from '../../spec.mjs'

export default defineComponent({
  name: 'GelButton',
  slug: 'gel-button',
  description: 'A glossy pill of coloured gel with light swirling inside, swelling toward the pointer and squashing when pressed.',
  controller: { create: 'createGelButton', from: '@uiverse/pro/gel-button', types: [] },
  props: [
    // Up to three CSS colours; default the theme's primary and two partners.
    { name: 'colors', type: 'string[]', sync: 'setColors', optional: true },
    // 1 is the designed pace; 0 holds still (the pointer still answers).
    { name: 'speed', type: 'number', sync: 'setSpeed', optional: true },
  ],
  events: [],
  slots: [{ name: 'default' }],
  mount: 'root',
  template: el('div', { 'data-slot': 'gel-button', ref: 'root' }, [
    el('canvas', { 'data-slot': 'gel-button-canvas', 'aria-hidden': 'true' }),
    el('div', { 'data-slot': 'gel-button-content' }, [slot('default', null)]),
  ]),
  demo: { content: '<strong class="pro-label">Press me</strong>' },
})
