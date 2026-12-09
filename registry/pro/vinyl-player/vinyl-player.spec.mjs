import { defineComponent, el, slot } from '../../spec.mjs'

export default defineComponent({
  name: 'VinylPlayer',
  slug: 'vinyl-player',
  description: 'A turntable with grooves catching a moving sheen as the record spins; a click lifts or drops the tonearm and the platter spins up or winds down.',
  controller: { create: 'createVinylPlayer', from: '@uiverse/pro/vinyl-player', types: [] },
  props: [
    // Up to three CSS colours; default the theme's primary and two partners.
    { name: 'colors', type: 'string[]', sync: 'setColors', optional: true },
    // 1 is the designed pace; 0 holds still (the pointer still answers).
    { name: 'speed', type: 'number', sync: 'setSpeed', optional: true },
  ],
  events: [],
  slots: [{ name: 'default' }],
  mount: 'root',
  template: el('div', { 'data-slot': 'vinyl-player', ref: 'root' }, [
    el('canvas', { 'data-slot': 'vinyl-player-canvas', 'aria-hidden': 'true' }),
    el('div', { 'data-slot': 'vinyl-player-content' }, [slot('default', null)]),
  ]),
  demo: { content: '<strong class="pro-label">Drop the needle</strong>' },
})
