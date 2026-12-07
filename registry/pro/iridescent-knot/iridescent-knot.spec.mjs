import { defineComponent, el, slot } from '../../spec.mjs'

export default defineComponent({
  name: 'IridescentKnot',
  slug: 'iridescent-knot',
  description: 'A torus knot in thin-film colours, like oil on chrome; the pointer tilts it and holding winds it up.',
  controller: { create: 'createIridescentKnot', from: '@uiverse/pro/iridescent-knot', types: [] },
  props: [
    // Up to three CSS colours; default the theme's primary and two partners.
    { name: 'colors', type: 'string[]', sync: 'setColors', optional: true },
    // 1 is the designed pace; 0 holds still (the pointer still answers).
    { name: 'speed', type: 'number', sync: 'setSpeed', optional: true },
  ],
  events: [],
  slots: [{ name: 'default' }],
  mount: 'root',
  template: el('div', { 'data-slot': 'iridescent-knot', ref: 'root' }, [
    el('canvas', { 'data-slot': 'iridescent-knot-canvas', 'aria-hidden': 'true' }),
    el('div', { 'data-slot': 'iridescent-knot-content' }, [slot('default', null)]),
  ]),
  demo: { content: '<strong class="pro-label">Hold to spin</strong>' },
})
