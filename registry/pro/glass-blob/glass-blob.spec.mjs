import { defineComponent, el, slot } from '../../spec.mjs'

export default defineComponent({
  name: 'GlassBlob',
  slug: 'glass-blob',
  description: 'A liquid glass blob in iridescent colours; it swells toward the pointer and churns while held.',
  controller: { create: 'createGlassBlob', from: '@uiverse/pro/glass-blob', types: [] },
  props: [
    // Up to three CSS colours; default the theme's primary and two partners.
    { name: 'colors', type: 'string[]', sync: 'setColors', optional: true },
    // 1 is the designed pace; 0 holds still (the pointer still answers).
    { name: 'speed', type: 'number', sync: 'setSpeed', optional: true },
  ],
  events: [],
  slots: [{ name: 'default' }],
  mount: 'root',
  template: el('div', { 'data-slot': 'glass-blob', ref: 'root' }, [
    el('canvas', { 'data-slot': 'glass-blob-canvas', 'aria-hidden': 'true' }),
    el('div', { 'data-slot': 'glass-blob-content' }, [slot('default', null)]),
  ]),
  demo: { content: '<strong class="pro-label">Hover, then hold</strong>' },
})
