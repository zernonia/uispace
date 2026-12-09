import { defineComponent, el, slot } from '../../spec.mjs'

export default defineComponent({
  name: 'DiceRoll',
  slug: 'dice-roll',
  description: 'Two dice on a felt tray; a click throws them tumbling across the felt to bounce off the rim and settle on a face.',
  controller: { create: 'createDiceRoll', from: '@uiverse/pro/dice-roll', types: [] },
  props: [
    // Up to three CSS colours; default the theme's primary and two partners.
    { name: 'colors', type: 'string[]', sync: 'setColors', optional: true },
    // 1 is the designed pace; 0 holds still (the pointer still answers).
    { name: 'speed', type: 'number', sync: 'setSpeed', optional: true },
  ],
  events: [],
  slots: [{ name: 'default' }],
  mount: 'root',
  template: el('div', { 'data-slot': 'dice-roll', ref: 'root' }, [
    el('canvas', { 'data-slot': 'dice-roll-canvas', 'aria-hidden': 'true' }),
    el('div', { 'data-slot': 'dice-roll-content' }, [slot('default', null)]),
  ]),
  demo: { content: '<strong class="pro-label">Roll the dice</strong>' },
})
