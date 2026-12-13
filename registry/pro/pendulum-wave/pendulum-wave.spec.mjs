import { defineComponent, el, slot } from '../../spec.mjs'

export default defineComponent({
  name: 'PendulumWave',
  slug: 'pendulum-wave',
  description: 'A row of pendulums of slightly different lengths drifting in and out of step into snakes, waves and chaos; a click lets them all go again.',
  controller: { create: 'createPendulumWave', from: '@uispace/pro/pendulum-wave', types: [] },
  props: [
    // Up to three CSS colours; default the theme's primary and two partners.
    { name: 'colors', type: 'string[]', sync: 'setColors', optional: true },
    // 1 is the designed pace; 0 holds still (the pointer still answers).
    { name: 'speed', type: 'number', sync: 'setSpeed', optional: true },
  ],
  events: [],
  slots: [{ name: 'default' }],
  mount: 'root',
  template: el('div', { 'data-slot': 'pendulum-wave', ref: 'root' }, [
    el('canvas', { 'data-slot': 'pendulum-wave-canvas', 'aria-hidden': 'true' }),
    el('div', { 'data-slot': 'pendulum-wave-content' }, [slot('default', null)]),
  ]),
  demo: { content: '<strong class="pro-label">Let them swing</strong>' },
})
