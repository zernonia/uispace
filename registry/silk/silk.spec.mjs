import { defineComponent, el, slot } from '../spec.mjs'

export default defineComponent({
  name: 'Silk',
  slug: 'silk',
  description: 'A sheet of silk rippling in slow folds with a sliding sheen; the pointer dents it, holding sends a wave.',
  controller: { create: 'createSilk', from: '@uiverse/scenes/silk', types: [] },
  props: [
    // Up to three CSS colours; default the theme's primary and two partners.
    { name: 'colors', type: 'string[]', sync: 'setColors', optional: true },
    // 1 is the designed pace; 0 holds still (the pointer still answers).
    { name: 'speed', type: 'number', sync: 'setSpeed', optional: true },
  ],
  events: [],
  slots: [{ name: 'default' }],
  mount: 'root',
  template: el('div', { 'data-slot': 'silk', ref: 'root' }, [
    el('canvas', { 'data-slot': 'silk-canvas', 'aria-hidden': 'true' }),
    el('div', { 'data-slot': 'silk-content' }, [slot('default', null)]),
  ]),
  demo: { content: '<strong class="scene-label">Touch the fabric</strong>' },
})
