import { defineComponent, el, slot } from '../../spec.mjs'

export default defineComponent({
  name: 'LightRibbons',
  slug: 'light-ribbons',
  description: 'Silky ribbons of light weaving and twisting; they bend toward the pointer and dance while held.',
  controller: { create: 'createLightRibbons', from: '@uiverse/pro/light-ribbons', types: [] },
  props: [
    // Up to three CSS colours; default the theme's primary and two partners.
    { name: 'colors', type: 'string[]', sync: 'setColors', optional: true },
    // 1 is the designed pace; 0 holds still (the pointer still answers).
    { name: 'speed', type: 'number', sync: 'setSpeed', optional: true },
  ],
  events: [],
  slots: [{ name: 'default' }],
  mount: 'root',
  template: el('div', { 'data-slot': 'light-ribbons', ref: 'root' }, [
    el('canvas', { 'data-slot': 'light-ribbons-canvas', 'aria-hidden': 'true' }),
    el('div', { 'data-slot': 'light-ribbons-content' }, [slot('default', null)]),
  ]),
  demo: { content: '<strong class="pro-label">Bend the light</strong>' },
})
