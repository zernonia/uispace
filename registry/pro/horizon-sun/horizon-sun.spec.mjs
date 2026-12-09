import { defineComponent, el, slot } from '../../spec.mjs'

export default defineComponent({
  name: 'HorizonSun',
  slug: 'horizon-sun',
  description: 'A low sun over still water at dusk, its reflection broken into ripples; the sun follows the pointer along the horizon and flares when held.',
  controller: { create: 'createHorizonSun', from: '@uiverse/pro/horizon-sun', types: [] },
  props: [
    // Up to three CSS colours; default the theme's primary and two partners.
    { name: 'colors', type: 'string[]', sync: 'setColors', optional: true },
    // 1 is the designed pace; 0 holds still (the pointer still answers).
    { name: 'speed', type: 'number', sync: 'setSpeed', optional: true },
  ],
  events: [],
  slots: [{ name: 'default' }],
  mount: 'root',
  template: el('div', { 'data-slot': 'horizon-sun', ref: 'root' }, [
    el('canvas', { 'data-slot': 'horizon-sun-canvas', 'aria-hidden': 'true' }),
    el('div', { 'data-slot': 'horizon-sun-content' }, [slot('default', null)]),
  ]),
  demo: { content: '<strong class="pro-label">Chase the sunset</strong>' },
})
