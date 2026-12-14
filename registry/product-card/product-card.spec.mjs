import { defineComponent, el, text, each, when } from '../spec.mjs'

export default defineComponent({
  name: 'ProductCard',
  slug: 'product-card',
  description: 'A product card: choosing a colour slides the picture to it, sizes are chips, the heart pops when saved, and Add to cart turns into a tick.',
  controller: { create: 'createProductCard', from: '@uispace/core/product-card', types: ['ProductColor'] },
  props: [
    { name: 'name', type: 'string', sync: 'setName' },
    { name: 'price', type: 'number', sync: 'setPrice' },
    // The price before a sale.
    { name: 'compareAt', type: 'number', sync: 'setCompareAt', optional: true },
    { name: 'currency', type: 'string', sync: 'setCurrency', optional: true },
    { name: 'colors', type: 'ProductColor[]', sync: 'setColors' },
    { name: 'sizes', type: 'string[]', sync: 'setSizes', optional: true },
    { name: 'rating', type: 'number', sync: 'setRating', optional: true },
    { name: 'reviews', type: 'number', sync: 'setReviews', optional: true },
    { name: 'badge', type: 'string', sync: 'setBadge', optional: true },
  ],
  events: [{ name: 'add', type: '{ color: string; size: string }', option: 'onAdd' }],
  slots: [],
  // What an AI agent may do with it (the agent bridge, @uispace/core/agent).
  agent: {
    actions: {
      pickColor: 'Choose a colour by its index.',
      pickSize: 'Choose a size: pass it as on the chip.',
      save: 'Save the product, or take it off the saved list.',
      add: 'Add the product to the cart as chosen.',
    },
  },
  mount: 'root',
  template: el('article', { 'data-slot': 'product-card', ref: 'root', '--hue': 'state.hue' }, [
    el('div', { 'data-slot': 'product-card-media' }, [
      el('div', { 'data-slot': 'product-card-strip', '--shift': 'state.shift', 'aria-hidden': 'true' }, [
        each('c', 'state.colors', 'c.id', el('span', { 'data-slot': 'product-card-shot', '--hue': 'c.hue' }, [when('c.image', el('img', { 'data-slot': 'product-card-image', ':src': 'c.image', alt: '', draggable: 'false', decoding: 'async' })), el('i')])),
      ]),
      when('state.badge', el('span', { 'data-slot': 'product-card-badge' }, [text('state.badge')])),
      el('button', { type: 'button', 'data-slot': 'product-card-save', ':aria-label': 'state.saveLabel', ':aria-pressed': "state.saved ? 'true' : 'false'", '@click': 'controller.save()' }),
    ]),
    el('div', { 'data-slot': 'product-card-body' }, [
      el('div', { 'data-slot': 'product-card-title' }, [el('h3', {}, [text('state.name')]), when('state.rating', el('small', {}, [text('state.rating'), ' ', text('state.reviews')]))]),
      el('p', { 'data-slot': 'product-card-price' }, [el('b', {}, [text('state.price')]), when('state.was', [el('s', {}, [text('state.was')]), el('em', {}, [text('state.off')])])]),
      el('div', { 'data-slot': 'product-card-colors', role: 'radiogroup', 'aria-label': 'Colour' }, [
        each('c', 'state.colors', 'c.id', el('button', { type: 'button', role: 'radio', ':aria-checked': "c.on ? 'true' : 'false'", ':aria-label': 'c.name', '--hue': 'c.hue', '@click': 'controller.pickColor(c.i)' })),
        el('small', {}, [text('state.colorName')]),
      ]),
      when('state.hasSizes', el('div', { 'data-slot': 'product-card-sizes', role: 'radiogroup', 'aria-label': 'Size', ':data-warn': "state.warn ? '' : undefined" }, [
        each('s', 'state.sizes', 's.id', el('button', { type: 'button', role: 'radio', ':aria-checked': "s.on ? 'true' : 'false'", '@click': 'controller.pickSize(s.id)' }, [text('s.label')])),
      ])),
      el('button', { type: 'button', 'data-slot': 'product-card-add', ':data-added': "state.added ? '' : undefined", ':data-warn': "state.warn ? '' : undefined", '@click': 'controller.add()' }, [el('span', { 'aria-live': 'polite' }, [text('state.addLabel')])]),
    ]),
  ]),
  demo: { imports: ['shoeColors'], props: { name: "'Trail Runner 2'", price: '128', compareAt: '160', colors: 'shoeColors', sizes: "['7', '8', '9', '10', '11']", rating: '4.7', reviews: '312', badge: "'New'" }, events: { add: '`Added ${e.color}, size ${e.size}`' } },
})
