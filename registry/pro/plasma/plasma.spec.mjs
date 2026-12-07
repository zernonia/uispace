import { defineComponent, el, slot } from '../../spec.mjs'

export default defineComponent({
  name: 'Plasma',
  slug: 'plasma',
  description: 'Interfering sine fields in the theme colours; the pointer adds its own wave source.',
  controller: { create: 'createPlasma', from: '@uiverse/pro/plasma', types: [] },
  props: [
    // Up to three CSS colours; default the theme's primary and two partners.
    { name: 'colors', type: 'string[]', sync: 'setColors', optional: true },
    // 1 is the designed pace; 0 holds still (the pointer still answers).
    { name: 'speed', type: 'number', sync: 'setSpeed', optional: true },
  ],
  events: [],
  slots: [{ name: 'default' }],
  mount: 'root',
  template: el('div', { 'data-slot': 'plasma', ref: 'root' }, [
    el('canvas', { 'data-slot': 'plasma-canvas', 'aria-hidden': 'true' }),
    el('div', { 'data-slot': 'plasma-content' }, [slot('default', null)]),
  ]),
  demo: { content: '<strong class="pro-label">Stir the plasma</strong>' },
})
