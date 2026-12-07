import { defineComponent, el, slot } from '../../spec.mjs'

export default defineComponent({
  name: 'HologramCard',
  slug: 'hologram-card',
  description: 'A floating holographic card with foil, scanlines and glitches; it tilts toward the pointer.',
  controller: { create: 'createHologramCard', from: '@uiverse/pro/hologram-card', types: [] },
  props: [
    // Up to three CSS colours; default the theme's primary and two partners.
    { name: 'colors', type: 'string[]', sync: 'setColors', optional: true },
    // 1 is the designed pace; 0 holds still (the pointer still answers).
    { name: 'speed', type: 'number', sync: 'setSpeed', optional: true },
  ],
  events: [],
  slots: [{ name: 'default' }],
  mount: 'root',
  template: el('div', { 'data-slot': 'hologram-card', ref: 'root' }, [
    el('canvas', { 'data-slot': 'hologram-card-canvas', 'aria-hidden': 'true' }),
    el('div', { 'data-slot': 'hologram-card-content' }, [slot('default', null)]),
  ]),
  demo: { content: '<strong class="pro-label">Tilt the card</strong>' },
})
