import { defineComponent, el, text, each, when } from '../spec.mjs'

export default defineComponent({
  name: 'OrderSummary',
  slug: 'order-summary',
  description: 'An order summary whose totals follow the quantities as they step up and down; lines can be removed, a promo code takes its discount off, and shipping turns free past a threshold.',
  controller: { create: 'createOrderSummary', from: '@uispace/core/order-summary', types: ['OrderLine'] },
  props: [
    { name: 'lines', type: 'OrderLine[]', sync: 'setLines' },
    { name: 'currency', type: 'string', sync: 'setCurrency', optional: true },
    // Shipping is free from this subtotal on.
    { name: 'freeOver', type: 'number', sync: 'setFreeOver', optional: true },
    { name: 'shipping', type: 'number', sync: 'setShipping', optional: true },
    // Promo codes and their discount, e.g. { SPRING: 0.1 }.
    { name: 'codes', type: 'Record<string, number>', sync: 'setCodes', optional: true },
  ],
  events: [{ name: 'checkout', type: '{ total: number }', option: 'onCheckout' }],
  slots: [],
  // What an AI agent may do with it (the agent bridge, @uispace/core/agent).
  agent: {
    actions: {
      inc: 'Add one of a line: pass its id.',
      dec: 'Take one off a line: pass its id.',
      remove: 'Remove a line from the order: pass its id.',
      type: 'Write a promo code in the field: pass the code.',
      apply: 'Apply the promo code in the field.',
      clearCode: 'Take the promo code off.',
      checkout: 'Check out with the order as it is.',
    },
    // A person approves these first.
    confirm: { checkout: 'Check out with the order as it is.' },
  },
  mount: 'root',
  template: el('section', { 'data-slot': 'order-summary', ref: 'root' }, [
    el('header', { 'data-slot': 'order-summary-head' }, [el('h3', {}, ['Your order']), el('small', {}, [text('state.count')])]),
    el('ul', { 'data-slot': 'order-summary-lines' }, [
      each('x', 'state.lines', 'x.id', el('li', { 'data-slot': 'order-summary-line', '--hue': 'x.hue', '--i': 'x.i' }, [
        el('span', { 'data-slot': 'order-summary-thumb', 'aria-hidden': 'true' }, [when('x.image', el('img', { 'data-slot': 'order-summary-image', ':src': 'x.image', alt: '', draggable: 'false', decoding: 'async' })), text('x.initial')]),
        el('span', { 'data-slot': 'order-summary-what' }, [el('b', {}, [text('x.name')]), el('small', {}, [text('x.variant')])]),
        el('span', { 'data-slot': 'order-summary-qty', role: 'group', ':aria-label': "'Quantity of ' + x.name" }, [
          el('button', { type: 'button', 'aria-label': 'Fewer', ':disabled': 'x.one', '@click': 'controller.dec(x.id)' }, ['−']),
          el('output', { 'aria-live': 'polite' }, [text('x.qty')]),
          el('button', { type: 'button', 'aria-label': 'More', '@click': 'controller.inc(x.id)' }, ['+']),
        ]),
        el('b', { 'data-slot': 'order-summary-price' }, [text('x.total')]),
        el('button', { type: 'button', 'data-slot': 'order-summary-remove', ':aria-label': "'Remove ' + x.name", '@click': 'controller.remove(x.id)' }, ['×']),
      ])),
    ]),
    when('state.empty', el('p', { 'data-slot': 'order-summary-empty' }, ['Your bag is empty.'])),
    when('state.nudge', el('div', { 'data-slot': 'order-summary-free', '--pct': 'state.freePct' }, [el('small', {}, [text('state.nudge')]), el('span', { 'aria-hidden': 'true' })])),
    el('div', { 'data-slot': 'order-summary-promo', ':data-bad': "state.bad ? '' : undefined" }, [
      el('input', { 'data-slot': 'order-summary-code', placeholder: 'Promo code', 'aria-label': 'Promo code', autocomplete: 'off' }),
      el('button', { type: 'button', 'data-slot': 'button', 'data-variant': 'outline', '@click': 'controller.apply()' }, ['Apply']),
    ]),
    el('dl', { 'data-slot': 'order-summary-totals' }, [
      el('div', {}, [el('dt', {}, ['Subtotal']), el('dd', {}, [text('state.subtotal')])]),
      when('state.hasDiscount', el('div', { 'data-slot': 'order-summary-discount' }, [el('dt', {}, ['Code ', text('state.code'), ' ', el('button', { type: 'button', 'aria-label': 'Remove code', '@click': 'controller.clearCode()' }, ['×'])]), el('dd', {}, [text('state.discount')])])),
      el('div', {}, [el('dt', {}, ['Shipping']), el('dd', {}, [text('state.shipping')])]),
      el('div', { 'data-slot': 'order-summary-total' }, [el('dt', {}, ['Total']), el('dd', { 'aria-live': 'polite' }, [text('state.total')])]),
    ]),
    el('button', { type: 'button', 'data-slot': 'button', 'data-variant': 'solid', 'data-size': 'lg', ':disabled': 'state.empty', '@click': 'controller.checkout()' }, ['Check out']),
  ]),
  demo: { imports: ['cart'], props: { lines: 'cart' }, events: { checkout: '`Checkout: ${e.total}`' } },
})
