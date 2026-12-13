import { defineComponent, el } from '../../spec.mjs'

export default defineComponent({
  name: 'ParticleText',
  slug: 'particle-text',
  description: 'A word drawn in WebGL particles that spring into place, scatter from the pointer, and fly into the next word when the text changes.',
  controller: { create: 'createParticleText', from: '@uispace/pro/particle-text', types: [] },
  props: [
    { name: 'text', type: 'string', sync: 'setText' },
    // CSS colour; default the theme's foreground.
    { name: 'color', type: 'string', sync: 'setColor', optional: true },
  ],
  events: [],
  slots: [],
  mount: 'root',
  template: el('div', { 'data-slot': 'particle-text', ref: 'root', role: 'img', ':aria-label': 'state.text' }, [
    el('canvas', { 'data-slot': 'particle-text-canvas', 'aria-hidden': 'true' }),
  ]),
})
