import { defineComponent, el, slot } from '../../spec.mjs'

export default defineComponent({
  name: 'PointWave',
  slug: 'point-wave',
  description: 'A sea of glowing points rolling in waves; a swell rises under the pointer and each click drops a spreading ring.',
  controller: { create: 'createPointWave', from: '@uiverse/pro/point-wave', types: [] },
  props: [
    // Up to three CSS colours; default the theme's primary and two partners.
    { name: 'colors', type: 'string[]', sync: 'setColors', optional: true },
    // 1 is the designed pace; 0 holds still (the pointer still answers).
    { name: 'speed', type: 'number', sync: 'setSpeed', optional: true },
  ],
  events: [],
  slots: [{ name: 'default' }],
  mount: 'root',
  template: el('div', { 'data-slot': 'point-wave', ref: 'root' }, [
    el('canvas', { 'data-slot': 'point-wave-canvas', 'aria-hidden': 'true' }),
    el('div', { 'data-slot': 'point-wave-content' }, [slot('default', null)]),
  ]),
  demo: { content: '<strong class="pro-label">Drop a ripple</strong>' },
})
