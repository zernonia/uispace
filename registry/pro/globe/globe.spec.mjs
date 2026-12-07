import { defineComponent, el } from '../../spec.mjs'

export default defineComponent({
  name: 'Globe',
  slug: 'globe',
  description: 'A WebGL globe of dots that turns on its own; drag to spin it and it keeps your spin before easing back.',
  controller: { create: 'createGlobe', from: '@uiverse/pro/globe', types: [] },
  props: [
    // CSS colour; default the theme's primary.
    { name: 'color', type: 'string', sync: 'setColor', optional: true },
    // Turns per minute when left alone; default 2.
    { name: 'speed', type: 'number', sync: 'setSpeed', optional: true },
  ],
  events: [],
  slots: [],
  mount: 'root',
  template: el('div', { 'data-slot': 'globe', ref: 'root', role: 'img', 'aria-label': 'A spinning globe' }, [
    el('canvas', { 'data-slot': 'globe-canvas', 'aria-hidden': 'true' }),
  ]),
})
