import { defineComponent, el, slot } from '../../spec.mjs'

export default defineComponent({
  name: 'Hourglass',
  slug: 'hourglass',
  description: 'Sand pouring in a thin stream from one bulb to the other as a pile grows below; a click flips the glass with a spin.',
  controller: { create: 'createHourglass', from: '@uiverse/pro/hourglass', types: [] },
  props: [
    // Up to three CSS colours; default the theme's primary and two partners.
    { name: 'colors', type: 'string[]', sync: 'setColors', optional: true },
    // 1 is the designed pace; 0 holds still (the pointer still answers).
    { name: 'speed', type: 'number', sync: 'setSpeed', optional: true },
  ],
  events: [],
  slots: [{ name: 'default' }],
  mount: 'root',
  template: el('div', { 'data-slot': 'hourglass', ref: 'root' }, [
    el('canvas', { 'data-slot': 'hourglass-canvas', 'aria-hidden': 'true' }),
    el('div', { 'data-slot': 'hourglass-content' }, [slot('default', null)]),
  ]),
  demo: { content: '<strong class="pro-label">Flip time</strong>' },
})
