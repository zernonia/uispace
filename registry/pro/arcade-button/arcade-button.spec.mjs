import { defineComponent, el, slot } from '../../spec.mjs'

export default defineComponent({
  name: 'ArcadeButton',
  slug: 'arcade-button',
  description: 'A big glossy arcade button in a metal bezel that lifts toward the pointer, sinks on a click and sends a ring of light across the floor.',
  controller: { create: 'createArcadeButton', from: '@uiverse/pro/arcade-button', types: [] },
  props: [
    // Up to three CSS colours; default the theme's primary and two partners.
    { name: 'colors', type: 'string[]', sync: 'setColors', optional: true },
    // 1 is the designed pace; 0 holds still (the pointer still answers).
    { name: 'speed', type: 'number', sync: 'setSpeed', optional: true },
  ],
  events: [],
  slots: [{ name: 'default' }],
  mount: 'root',
  template: el('div', { 'data-slot': 'arcade-button', ref: 'root' }, [
    el('canvas', { 'data-slot': 'arcade-button-canvas', 'aria-hidden': 'true' }),
    el('div', { 'data-slot': 'arcade-button-content' }, [slot('default', null)]),
  ]),
  demo: { content: '<strong class="pro-label">Insert coin</strong>' },
})
