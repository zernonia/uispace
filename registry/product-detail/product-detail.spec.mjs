import { defineComponent, el, text, each, when } from '../spec.mjs'

export default defineComponent({
  name: 'ProductDetail',
  slug: 'product-detail',
  block: 'Commerce',
  description: 'A product page: thumbnails slide the gallery, colours retint it, sizes are required, and Add to bag sends a dot flying to the bag count.',
  controller: { create: 'createProductDetail', from: '@uispace/core/blocks/product-detail', types: ['ProductInfo', 'ProductShade'] },
  props: [
    { name: 'name', type: 'string', sync: 'setName' },
    { name: 'price', type: 'number', sync: 'setPrice' },
    { name: 'compareAt', type: 'number', sync: 'setCompareAt', optional: true },
    { name: 'currency', type: 'string', sync: 'setCurrency', optional: true },
    { name: 'description', type: 'string', sync: 'setDescription' },
    { name: 'colors', type: 'ProductShade[]', sync: 'setColors' },
    { name: 'sizes', type: 'string[]', sync: 'setSizes' },
    { name: 'details', type: 'ProductInfo[]', sync: 'setDetails', optional: true },
    { name: 'rating', type: 'number', sync: 'setRating', optional: true },
    { name: 'reviews', type: 'number', sync: 'setReviews', optional: true },
  ],
  events: [{ name: 'add', type: '{ color: string; size: string; qty: number }', option: 'onAdd' }],
  slots: [],
  // What an AI agent may do with it (the agent bridge, @uispace/core/agent).
  agent: {
    actions: {
      shot: 'Show one picture by its index.',
      color: 'Choose a colour by its index.',
      size: 'Choose a size: pass it as on the chip.',
      qty: 'Change the quantity: pass 1 to add one, -1 to take one off.',
      detail: 'Open or close a details section: pass its id.',
      add: 'Add to the bag as chosen. A size must be chosen first.',
    },
  },
  mount: 'root',
  template: el('section', { 'data-slot': 'product-detail', 'data-block': '', ref: 'root', ':data-visible': "state.visible ? '' : undefined", '--hue': 'state.hue' }, [
    el('div', { 'data-slot': 'product-detail-gallery' }, [
      el('div', { 'data-slot': 'product-detail-stage', role: 'group', 'aria-roledescription': 'carousel', 'aria-label': 'Product photos' }, [
        el('div', { 'data-slot': 'product-detail-strip', '--shift': 'state.shift' }, [
          each('s', 'state.shots', 's.id', el('div', { 'data-slot': 'product-detail-shot', ':data-view': 's.s', ':aria-hidden': "s.on ? undefined : 'true'" }, [when('s.image', el('img', { 'data-slot': 'product-detail-image', ':src': 's.image', alt: '', draggable: 'false', decoding: 'async' })), el('i', { 'aria-hidden': 'true' })])),
        ]),
      ]),
      el('div', { 'data-slot': 'product-detail-thumbs' }, [
        each('s', 'state.shots', 's.id', el('button', { type: 'button', ':data-view': 's.s', ':aria-current': "s.on ? 'true' : undefined", ':aria-label': 's.label', '@click': 'controller.shot(s.i)' }, [when('s.image', el('img', { 'data-slot': 'product-detail-image', ':src': 's.image', alt: '', draggable: 'false', decoding: 'async' })), el('i', { 'aria-hidden': 'true' })])),
      ]),
    ]),
    el('div', { 'data-slot': 'product-detail-info' }, [
      el('div', { 'data-slot': 'product-detail-top' }, [
        when('state.rating', el('p', { 'data-slot': 'product-detail-rating' }, [el('span', { 'aria-hidden': 'true', '--fill': 'state.stars' }), text('state.rating')])),
        el('span', { 'data-slot': 'product-detail-bag', ':data-full': "state.hasBag ? '' : undefined", 'aria-live': 'polite' }, [el('i', { 'aria-hidden': 'true' }), el('b', {}, [text('state.bag')]), el('span', { 'data-slot': 'sr-only' }, [' in bag'])]),
      ]),
      el('h2', {}, [text('state.name')]),
      el('p', { 'data-slot': 'product-detail-price' }, [el('b', {}, [text('state.price')]), when('state.compare', el('s', {}, [text('state.compare')]))]),
      el('p', { 'data-slot': 'product-detail-text' }, [text('state.description')]),
      el('div', { 'data-slot': 'product-detail-pick' }, [
        el('span', {}, ['Colour ', el('b', {}, [text('state.colorName')])]),
        el('div', { 'data-slot': 'product-detail-colors', role: 'radiogroup', 'aria-label': 'Colour' }, [
          each('c', 'state.colors', 'c.name', el('button', { type: 'button', role: 'radio', '--c': 'c.hue', ':aria-checked': "c.on ? 'true' : 'false'", ':aria-label': 'c.label', '@click': 'controller.color(c.i)' })),
        ]),
      ]),
      el('div', { 'data-slot': 'product-detail-pick' }, [
        el('span', {}, ['Size', when('state.warn', el('em', { role: 'alert' }, [' · choose a size']))]),
        el('div', { 'data-slot': 'product-detail-sizes', role: 'radiogroup', 'aria-label': 'Size', ':data-warn': "state.warn ? '' : undefined" }, [
          each('s', 'state.sizes', 's.id', el('button', { type: 'button', role: 'radio', ':aria-checked': "s.on ? 'true' : 'false'", '@click': 'controller.size(s.s)' }, [text('s.s')])),
        ]),
      ]),
      el('div', { 'data-slot': 'product-detail-buy' }, [
        el('div', { 'data-slot': 'product-detail-qty' }, [
          el('button', { type: 'button', 'aria-label': 'Fewer', ':disabled': 'state.fewest', '@click': 'controller.qty(-1)' }, ['−']),
          el('output', { 'aria-label': 'Quantity' }, [text('state.qty')]),
          el('button', { type: 'button', 'aria-label': 'More', '@click': 'controller.qty(1)' }, ['+']),
        ]),
        el('button', { type: 'button', 'data-slot': 'product-detail-add', '@click': 'controller.add()' }, ['Add to bag']),
      ]),
      el('div', { 'data-slot': 'product-detail-details' }, [
        each('d', 'state.details', 'd.id', el('div', { ':data-open': "d.open ? '' : undefined" }, [
          el('button', { type: 'button', ':aria-expanded': "d.open ? 'true' : 'false'", '@click': 'controller.detail(d.id)' }, [text('d.title'), el('i', { 'aria-hidden': 'true' })]),
          el('div', { 'data-slot': 'product-detail-more' }, [el('p', {}, [text('d.text')])]),
        ])),
      ]),
    ]),
  ]),
  demo: { imports: ['productShades', 'productInfo'], props: { name: "'Trail Runner 2'", price: '128', compareAt: '160', description: "'A light, springy trail shoe with a grippy sole and a knit upper that breathes on long climbs.'", colors: 'productShades', sizes: "['7', '8', '9', '10', '11', '12']", details: 'productInfo', rating: '4.7', reviews: '312' }, events: { add: '`Added ${e.qty} × ${e.color} ${e.size}`' } },
})
