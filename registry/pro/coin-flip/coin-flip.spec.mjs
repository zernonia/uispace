import { defineComponent, el, slot } from '../../spec.mjs'

export default defineComponent({
  name: 'CoinFlip',
  slug: 'coin-flip',
  description: 'A heavy gold coin spinning on its edge on a dark table; a click tosses it high and it tumbles, lands and settles.',
  controller: { create: 'createCoinFlip', from: '@uispace/pro/coin-flip', types: [] },
  props: [
    // Up to three CSS colours; default the theme's primary and two partners.
    { name: 'colors', type: 'string[]', sync: 'setColors', optional: true },
    // 1 is the designed pace; 0 holds still (the pointer still answers).
    { name: 'speed', type: 'number', sync: 'setSpeed', optional: true },
  ],
  events: [],
  slots: [{ name: 'default' }],
  mount: 'root',
  template: el('div', { 'data-slot': 'coin-flip', ref: 'root' }, [
    el('canvas', { 'data-slot': 'coin-flip-canvas', 'aria-hidden': 'true' }),
    el('div', { 'data-slot': 'coin-flip-content' }, [slot('default', null)]),
  ]),
  demo: { content: '<strong class="pro-label">Heads or tails</strong>' },
})
