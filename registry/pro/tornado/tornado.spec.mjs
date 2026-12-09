import { defineComponent, el, slot } from '../../spec.mjs'

export default defineComponent({
  name: 'Tornado',
  slug: 'tornado',
  description: 'Thousands of specks spiralling up a twisting funnel whose foot follows the pointer; holding spins it into a storm.',
  controller: { create: 'createTornado', from: '@uiverse/pro/tornado', types: [] },
  props: [
    // Up to three CSS colours; default the theme's primary and two partners.
    { name: 'colors', type: 'string[]', sync: 'setColors', optional: true },
    // 1 is the designed pace; 0 holds still (the pointer still answers).
    { name: 'speed', type: 'number', sync: 'setSpeed', optional: true },
  ],
  events: [],
  slots: [{ name: 'default' }],
  mount: 'root',
  template: el('div', { 'data-slot': 'tornado', ref: 'root' }, [
    el('canvas', { 'data-slot': 'tornado-canvas', 'aria-hidden': 'true' }),
    el('div', { 'data-slot': 'tornado-content' }, [slot('default', null)]),
  ]),
  demo: { content: '<strong class="pro-label">Steer the storm</strong>' },
})
