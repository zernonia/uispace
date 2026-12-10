import { defineComponent, el, slot } from '../spec.mjs'

export default defineComponent({
  name: 'FlowLines',
  slug: 'flow-lines',
  description: 'Fine streaks combed along a slowly turning current; the pointer stirs a vortex into the flow.',
  controller: { create: 'createFlowLines', from: '@uiverse/scenes/flow-lines', types: [] },
  props: [
    // Up to three CSS colours; default the theme's primary and two partners.
    { name: 'colors', type: 'string[]', sync: 'setColors', optional: true },
    // 1 is the designed pace; 0 holds still (the pointer still answers).
    { name: 'speed', type: 'number', sync: 'setSpeed', optional: true },
  ],
  events: [],
  slots: [{ name: 'default' }],
  mount: 'root',
  template: el('div', { 'data-slot': 'flow-lines', ref: 'root' }, [
    el('canvas', { 'data-slot': 'flow-lines-canvas', 'aria-hidden': 'true' }),
    el('div', { 'data-slot': 'flow-lines-content' }, [slot('default', null)]),
  ]),
  demo: { content: '<strong class="scene-label">Stir the current</strong>' },
})
