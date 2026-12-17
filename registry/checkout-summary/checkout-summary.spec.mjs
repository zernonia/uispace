import { defineComponent, el, text, each, when, prim } from '../spec.mjs'

export default defineComponent({
  name: 'CheckoutSummary',
  slug: 'checkout-summary',
  block: 'Commerce',
  description: 'Checkout on one screen: delivery choices beside the order, a total that includes the chosen delivery, and Place order turning into a drawn tick.',
  controller: { create: 'createCheckoutSummary', from: '@uispace/core/blocks/checkout-summary', types: ['CheckoutLine', 'Delivery'] },
  props: [
    { name: 'lines', type: 'CheckoutLine[]', sync: 'setLines' },
    { name: 'deliveries', type: 'Delivery[]', sync: 'setDeliveries' },
    { name: 'currency', type: 'string', sync: 'setCurrency', optional: true },
    { name: 'tax', type: 'number', sync: 'setTax', optional: true },
  ],
  events: [{ name: 'place', type: '{ total: number; delivery: string }', option: 'onPlace' }],
  slots: [],
  // What an AI agent may do with it (the agent bridge, @uispace/core/agent).
  agent: {
    actions: {
      delivery: 'Choose a delivery option: pass its id.',
      place: 'Place the order with the chosen delivery.',
      reset: 'Start the checkout again.',
    },
    // A person approves these first.
    confirm: { place: 'Place the order with the chosen delivery.' },
  },
  mount: 'root',
  template: el('section', { 'data-slot': 'checkout-summary', 'data-block': '', ref: 'root', ':data-visible': "state.visible ? '' : undefined" }, [
    el('div', { 'data-slot': 'checkout-summary-grid', ':data-done': "state.done ? '' : undefined" }, [
      el('div', { 'data-slot': 'checkout-summary-main' }, [
        when('!state.done',
          el('div', { 'data-slot': 'checkout-summary-form' }, [
            el('h2', {}, ['Delivery']),
            el('div', { 'data-slot': 'checkout-summary-address' }, [el('b', {}, ['Ada Lovelace']), el('span', {}, ['12 Rua da Rosa, 1200-385 Lisbon, Portugal']), el('button', { type: 'button' }, ['Change'])]),
            prim('RadioGroup', { 'data-part': 'checkout-summary-options', 'data-variant': 'tiles', ':value': "state.deliveryPick", '@valueChange': "controller.delivery($value)", 'aria-label': 'Delivery speed' }, [
              each('d', 'state.deliveries', 'd.id', prim('Radio', { ':value': "d.id", ':disabled': 'state.busy' }, [
                el('i', { 'aria-hidden': 'true' }), el('span', {}, [el('b', {}, [text('d.label')]), el('small', {}, [text('d.days')])]), el('span', {}, [text('d.money')]),
              ])),
            ]),
            el('button', { type: 'button', 'data-slot': 'checkout-summary-place', ':data-busy': "state.busy ? '' : undefined", '@click': 'controller.place()' }, [text('state.button')]),
          ]),
          el('div', { 'data-slot': 'checkout-summary-done', role: 'status' }, [
            el('svg', { viewBox: '0 0 52 52', 'aria-hidden': 'true' }, [el('circle', { cx: '26', cy: '26', r: '24' }), el('path', { d: 'M15 27l7 7 15-16' })]),
            el('h2', {}, ['Order placed']),
            el('p', {}, ['Order ', el('b', {}, [text('state.order')]), ' arrives ', text('state.when'), '. A receipt is on its way.']),
            el('button', { type: 'button', 'data-slot': 'button', 'data-variant': 'outline', 'data-size': 'sm', '@click': 'controller.reset()' }, ['Back to checkout']),
          ])),
      ]),
      el('aside', { 'data-slot': 'checkout-summary-order' }, [
        el('h3', {}, ['Your order']),
        el('ul', {}, [
          each('x', 'state.lines', 'x.id', el('li', { '--i': 'x.i', '--hue': 'x.hue' }, [
            el('span', { 'data-slot': 'checkout-summary-thumb', 'aria-hidden': 'true' }, [when('x.image', el('img', { 'data-slot': 'checkout-summary-image', ':src': 'x.image', alt: '', draggable: 'false', decoding: 'async' })), text('x.mark'), el('small', {}, [text('x.qty')])]),
            el('span', {}, [el('b', {}, [text('x.name')]), el('small', {}, [text('x.variant')])]),
            el('span', {}, [text('x.money')]),
          ])),
        ]),
        el('dl', {}, [
          el('div', {}, [el('dt', {}, ['Subtotal']), el('dd', {}, [text('state.sub')])]),
          el('div', {}, [el('dt', {}, ['Delivery']), el('dd', { 'data-slot': 'checkout-summary-tick' }, [text('state.ship')])]),
          el('div', {}, [el('dt', {}, ['Tax']), el('dd', {}, [text('state.tax')])]),
          el('div', { 'data-slot': 'checkout-summary-total' }, [el('dt', {}, ['Total']), el('dd', { 'aria-live': 'polite' }, [text('state.total')])]),
        ]),
      ]),
    ]),
  ]),
  demo: { imports: ['checkoutLines', 'deliveries'], props: { lines: 'checkoutLines', deliveries: 'deliveries' }, events: { place: '`Placed $${e.total} (${e.delivery})`' } },
})
