import { defineComponent, el, slot } from '../../spec.mjs'

export default defineComponent({
  name: 'LiquidChrome',
  slug: 'liquid-chrome',
  description: 'A molten chrome surface reflecting the theme colours; the pointer dents it, holding ripples it.',
  controller: { create: 'createLiquidChrome', from: '@uiverse/pro/liquid-chrome', types: [] },
  props: [
    // Up to three CSS colours; default the theme's primary and two partners.
    { name: 'colors', type: 'string[]', sync: 'setColors', optional: true },
    // 1 is the designed pace; 0 holds still (the pointer still answers).
    { name: 'speed', type: 'number', sync: 'setSpeed', optional: true },
  ],
  events: [],
  slots: [{ name: 'default' }],
  mount: 'root',
  template: el('div', { 'data-slot': 'liquid-chrome', ref: 'root' }, [
    el('canvas', { 'data-slot': 'liquid-chrome-canvas', 'aria-hidden': 'true' }),
    el('div', { 'data-slot': 'liquid-chrome-content' }, [slot('default', null)]),
  ]),
  demo: { content: '<strong class="pro-label">Press the metal</strong>' },
})
