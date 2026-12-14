import { defineComponent, el, text, each, when, use } from '../spec.mjs'
import { section, head, panel } from '../_block-parts.mjs'
import ProductCard from '../product-card/product-card.spec.mjs'
import OrderSummary from '../order-summary/order-summary.spec.mjs'

export default defineComponent({
  name: 'ShopCart',
  slug: 'shop-cart',
  block: 'Commerce',
  description: 'A product card beside the cart: Add to cart puts the chosen colour and size in the order summary.',
  controller: { create: 'createShopCart', from: '@uispace/core/blocks/shop-cart', types: ['ProductColor', 'OrderLine'] },
  props: [
    { name: 'heading', type: 'string', sync: 'setHeading', optional: true },
    { name: 'subheading', type: 'string', sync: 'setSubheading', optional: true },
    { name: 'name', type: 'string', sync: 'setName' },
    { name: 'price', type: 'number', sync: 'setPrice' },
    { name: 'compareAt', type: 'number', sync: 'setCompareAt', optional: true },
    { name: 'colors', type: 'ProductColor[]', sync: 'setColors' },
    { name: 'sizes', type: 'string[]', sync: 'setSizes', optional: true },
    { name: 'rating', type: 'number', sync: 'setRating', optional: true },
    { name: 'reviews', type: 'number', sync: 'setReviews', optional: true },
    { name: 'badge', type: 'string', sync: 'setBadge', optional: true },
    { name: 'lines', type: 'OrderLine[]', sync: 'setLines', optional: true },
    { name: 'freeOver', type: 'number', sync: 'setFreeOver', optional: true },
  ],
  events: [
    { name: 'add', type: '{ color: string; size: string }', option: 'onAdd' },
    { name: 'checkout', type: '{ total: number }', option: 'onCheckout' },
  ],
  slots: [],
  // What an AI agent may do with it (the agent bridge, @uispace/core/agent).
  agent: {
    actions: {
      add: 'Put the product in the cart: pass the colour and the size.',
    },
  },
  mount: 'root',
  template: section('shop-cart', [
    head(),
    el('div', { 'data-slot': 'shop-cart-grid' }, [
      use(ProductCard, { ':name': 'state.name', ':price': 'state.price', ':compareAt': 'state.compareAt', ':colors': 'state.colors', ':sizes': 'state.sizes', ':rating': 'state.rating', ':reviews': 'state.reviews', ':badge': 'state.badge', '@add': 'controller.add($event.color, $event.size)' }),
      use(OrderSummary, { ':lines': 'state.lines', ':freeOver': 'state.freeOver', '@checkout': 'controller.checkout($event.total)' }),
    ]),
  ]),
  demo: { imports: ['shoeColors', 'cart'], props: { heading: "'Shop'", subheading: "'Pick a colour and size, add it, check out.'", name: "'Trail Runner 2'", price: '128', compareAt: '160', colors: 'shoeColors', sizes: "['7', '8', '9', '10', '11']", rating: '4.7', reviews: '312', badge: "'New'", lines: 'cart.slice(1)' }, events: { add: '`Added ${e.color}, size ${e.size}`', checkout: '`Checkout ${e.total}`' } },
})
