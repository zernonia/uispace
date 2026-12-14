import { defineComponent, el, text, each, when } from '../spec.mjs'

export default defineComponent({
  name: 'ProductGrid',
  slug: 'product-grid',
  block: 'Commerce',
  description: 'A shop grid with category chips and a sort; cards lift with a quick-add sliding up and a heart to save, and settle into place when sorted.',
  controller: { create: 'createProductGrid', from: '@uispace/core/blocks/product-grid', types: ['ShopItem'] },
  props: [
    { name: 'heading', type: 'string', sync: 'setHeading' },
    { name: 'subheading', type: 'string', sync: 'setSubheading', optional: true },
    { name: 'items', type: 'ShopItem[]', sync: 'setItems' },
    { name: 'currency', type: 'string', sync: 'setCurrency', optional: true },
  ],
  events: [{ name: 'add', type: '{ id: string }', option: 'onAdd' }],
  slots: [],
  // What an AI agent may do with it (the agent bridge, @uispace/core/agent).
  agent: {
    actions: {
      cat: 'Show one category: pass its id.',
      sort: 'Sort by "featured", "low" (price, low to high) or "high".',
      save: 'Save a product, or take it off the saved list: pass its id.',
      add: 'Add a product to the cart: pass its id.',
    },
  },
  mount: 'root',
  template: el('section', { 'data-slot': 'product-grid', 'data-block': '', ref: 'root', ':data-visible': "state.visible ? '' : undefined" }, [
    el('header', { 'data-slot': 'product-grid-head' }, [
      el('div', {}, [el('h2', {}, [text('state.heading')]), el('p', {}, [text('state.subheading')])]),
      el('div', { 'data-slot': 'product-grid-sort', role: 'radiogroup', 'aria-label': 'Sort' }, [
        each('s', 'state.sorts', 's.id', el('button', { type: 'button', role: 'radio', ':aria-checked': "s.on ? 'true' : 'false'", '@click': 'controller.sort(s.id)' }, [text('s.label')])),
      ]),
    ]),
    el('div', { 'data-slot': 'product-grid-bar' }, [
      el('div', { 'data-slot': 'product-grid-cats', role: 'radiogroup', 'aria-label': 'Category' }, [
        each('c', 'state.cats', 'c.id', el('button', { type: 'button', role: 'radio', ':aria-checked': "c.on ? 'true' : 'false'", '@click': 'controller.cat(c.id)' }, [text('c.label')])),
      ]),
      el('small', { 'aria-live': 'polite' }, [text('state.count')]),
    ]),
    el('ul', { 'data-slot': 'product-grid-list' }, [
      each('x', 'state.items', 'x.key', el('li', { 'data-slot': 'product-grid-card', '--i': 'x.i', '--hue': 'x.hue' }, [
        el('div', { 'data-slot': 'product-grid-media' }, [
          when('x.image', el('img', { 'data-slot': 'product-grid-image', ':src': 'x.image', alt: '', draggable: 'false', decoding: 'async' })),
          el('i', { 'aria-hidden': 'true' }),
          when('x.badge', el('span', { 'data-slot': 'product-grid-badge' }, [text('x.badge')])),
          el('button', { type: 'button', 'data-slot': 'product-grid-save', ':aria-pressed': "x.saved ? 'true' : 'false'", ':aria-label': 'x.saveLabel', '@click': 'controller.save(x.id)' }),
          el('button', { type: 'button', 'data-slot': 'product-grid-add', ':data-added': "x.added ? '' : undefined", '@click': 'controller.add(x.id)' }, [text('x.addLabel')]),
        ]),
        el('div', { 'data-slot': 'product-grid-body' }, [
          el('span', {}, [el('b', {}, [text('x.name')]), el('small', {}, [text('x.category'), when('x.stars', el('span', {}, [' · ', text('x.stars')]))])]),
          el('b', {}, [text('x.money')]),
        ]),
      ])),
    ]),
  ]),
  demo: { imports: ['shopItems'], props: { heading: "'New this season'", subheading: "'Made for long days outside.'", items: 'shopItems' }, events: { add: '`Added ${e.id}`' } },
})
