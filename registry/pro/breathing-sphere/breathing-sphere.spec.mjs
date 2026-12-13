import { defineComponent, el, slot } from '../../spec.mjs'

export default defineComponent({
  name: 'BreathingSphere',
  slug: 'breathing-sphere',
  description: 'A sphere of dots that slowly breathes; dots rise toward the pointer, holding makes it hold its breath.',
  controller: { create: 'createBreathingSphere', from: '@uispace/pro/breathing-sphere', types: [] },
  props: [
    // Up to three CSS colours; default the theme's primary and two partners.
    { name: 'colors', type: 'string[]', sync: 'setColors', optional: true },
    // 1 is the designed pace; 0 holds still (the pointer still answers).
    { name: 'speed', type: 'number', sync: 'setSpeed', optional: true },
  ],
  events: [],
  slots: [{ name: 'default' }],
  mount: 'root',
  template: el('div', { 'data-slot': 'breathing-sphere', ref: 'root' }, [
    el('canvas', { 'data-slot': 'breathing-sphere-canvas', 'aria-hidden': 'true' }),
    el('div', { 'data-slot': 'breathing-sphere-content' }, [slot('default', null)]),
  ]),
  demo: { content: '<strong class="pro-label">Hover to reach</strong>' },
})
