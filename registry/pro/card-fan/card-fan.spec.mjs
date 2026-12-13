import { defineComponent, el, slot } from '../../spec.mjs'

export default defineComponent({
  name: 'CardFan',
  slug: 'card-fan',
  description: 'A hand of glossy cards fanned out in 3D; the card under the pointer rises toward you and a click riffles them into a new order.',
  controller: { create: 'createCardFan', from: '@uispace/pro/card-fan', types: [] },
  props: [
    // Up to three CSS colours; default the theme's primary and two partners.
    { name: 'colors', type: 'string[]', sync: 'setColors', optional: true },
    // 1 is the designed pace; 0 holds still (the pointer still answers).
    { name: 'speed', type: 'number', sync: 'setSpeed', optional: true },
  ],
  events: [],
  slots: [{ name: 'default' }],
  mount: 'root',
  template: el('div', { 'data-slot': 'card-fan', ref: 'root' }, [
    el('canvas', { 'data-slot': 'card-fan-canvas', 'aria-hidden': 'true' }),
    el('div', { 'data-slot': 'card-fan-content' }, [slot('default', null)]),
  ]),
  demo: { content: '<strong class="pro-label">Pick a card</strong>' },
})
