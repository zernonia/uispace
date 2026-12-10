import { defineComponent, el, slot } from '../spec.mjs'

export default defineComponent({
  name: 'Fireflies',
  slug: 'fireflies',
  description: 'Soft lights drifting and blinking in the dark; they swarm around the pointer and flare while held.',
  controller: { create: 'createFireflies', from: '@uiverse/scenes/fireflies', types: [] },
  props: [
    // Up to three CSS colours; default the theme's primary and two partners.
    { name: 'colors', type: 'string[]', sync: 'setColors', optional: true },
    // 1 is the designed pace; 0 holds still (the pointer still answers).
    { name: 'speed', type: 'number', sync: 'setSpeed', optional: true },
  ],
  events: [],
  slots: [{ name: 'default' }],
  mount: 'root',
  template: el('div', { 'data-slot': 'fireflies', ref: 'root' }, [
    el('canvas', { 'data-slot': 'fireflies-canvas', 'aria-hidden': 'true' }),
    el('div', { 'data-slot': 'fireflies-content' }, [slot('default', null)]),
  ]),
  demo: { content: '<strong class="scene-label">Gather them</strong>' },
})
