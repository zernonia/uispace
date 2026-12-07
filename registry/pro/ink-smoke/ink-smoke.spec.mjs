import { defineComponent, el, slot } from '../../spec.mjs'

export default defineComponent({
  name: 'InkSmoke',
  slug: 'ink-smoke',
  description: 'Coloured ink curling through water from folded noise; the pointer stirs it, holding pours more.',
  controller: { create: 'createInkSmoke', from: '@uiverse/pro/ink-smoke', types: [] },
  props: [
    // Up to three CSS colours; default the theme's primary and two partners.
    { name: 'colors', type: 'string[]', sync: 'setColors', optional: true },
    // 1 is the designed pace; 0 holds still (the pointer still answers).
    { name: 'speed', type: 'number', sync: 'setSpeed', optional: true },
  ],
  events: [],
  slots: [{ name: 'default' }],
  mount: 'root',
  template: el('div', { 'data-slot': 'ink-smoke', ref: 'root' }, [
    el('canvas', { 'data-slot': 'ink-smoke-canvas', 'aria-hidden': 'true' }),
    el('div', { 'data-slot': 'ink-smoke-content' }, [slot('default', null)]),
  ]),
  demo: { content: '<strong class="pro-label">Stir the ink</strong>' },
})
