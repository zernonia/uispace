import { defineComponent, el, text, each, when } from '../spec.mjs'

export default defineComponent({
  name: 'NumberTicker',
  slug: 'number-ticker',
  description: 'A number whose digits roll to their new value on a spring, place by place.',
  controller: { create: 'createNumberTicker', from: '@uispace/core/number-ticker', types: [] },
  props: [
    { name: 'value', type: 'number', sync: 'setValue' },
    // Intl.NumberFormat options: currency, percent, compact, decimals…
    { name: 'format', type: 'Intl.NumberFormatOptions', sync: 'setFormat', optional: true },
  ],
  events: [],
  slots: [],
  mount: 'root',
  template: el('span', { 'data-slot': 'number-ticker', ref: 'root', role: 'img', ':aria-label': 'state.label' }, [
    each('char', 'state.chars', 'char.key',
      el('span', { 'data-slot': 'number-ticker-char', ':data-digit': 'char.digit', 'aria-hidden': 'true', '--digit': 'char.digit ?? 0' }, [
        when('char.digit !== null',
          el('span', { 'data-slot': 'number-ticker-reel' }, [
            each('n', 'state.reel', 'n', el('span', {}, [text('n')])),
          ]),
          [text('char.char')]),
      ])),
  ]),
})
