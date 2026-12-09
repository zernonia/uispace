import { defineComponent, el, slot } from '../../spec.mjs'

export default defineComponent({
  name: 'PaperBoat',
  slug: 'paper-boat',
  description: 'A folded paper boat bobbing on a rainy puddle with rings spreading where drops land; rain falls under the pointer and a click rocks the boat.',
  controller: { create: 'createPaperBoat', from: '@uiverse/pro/paper-boat', types: [] },
  props: [
    // Up to three CSS colours; default the theme's primary and two partners.
    { name: 'colors', type: 'string[]', sync: 'setColors', optional: true },
    // 1 is the designed pace; 0 holds still (the pointer still answers).
    { name: 'speed', type: 'number', sync: 'setSpeed', optional: true },
  ],
  events: [],
  slots: [{ name: 'default' }],
  mount: 'root',
  template: el('div', { 'data-slot': 'paper-boat', ref: 'root' }, [
    el('canvas', { 'data-slot': 'paper-boat-canvas', 'aria-hidden': 'true' }),
    el('div', { 'data-slot': 'paper-boat-content' }, [slot('default', null)]),
  ]),
  demo: { content: '<strong class="pro-label">Make it rain</strong>' },
})
