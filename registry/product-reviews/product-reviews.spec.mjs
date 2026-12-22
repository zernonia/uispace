import { defineComponent, el, text, each, when, use } from '../spec.mjs'
import { section, head, panel } from '../_block-parts.mjs'
import RatingSummary from '../rating-summary/rating-summary.spec.mjs'

export default defineComponent({
  name: 'ProductReviews',
  slug: 'product-reviews',
  block: 'Commerce',
  description: 'Product reviews: the rating summary (pick a row of stars to filter) beside the reviews.',
  controller: { create: 'createProductReviews', from: '@uispace/core/blocks/product-reviews', types: ['ReviewItem'] },
  props: [
    { name: 'heading', type: 'string', sync: 'setHeading', optional: true },
    { name: 'subheading', type: 'string', sync: 'setSubheading', optional: true },
    { name: 'reviews', type: 'ReviewItem[]', sync: 'setReviews' },
  ],
  events: [
    { name: 'filter', type: '{ stars: number | null }', option: 'onFilter' },
  ],
  slots: [],
  // What an AI agent may do with it (the agent bridge, @uispace/core/agent).
  agent: {
    actions: {
      filter: 'Show only reviews with this many stars (1 to 5); null shows every review.',
    },
  },
  mount: 'root',
  template: section('product-reviews', [
    head(),
    el('div', { 'data-slot': 'product-reviews-grid' }, [
      use(RatingSummary, { ':counts': 'state.counts', '@filter': 'controller.filter($event.stars)' }),
      el('div', { 'data-slot': 'product-reviews-list' }, [
        el('p', { 'data-slot': 'block-note', 'aria-live': 'polite' }, [text('state.filterText')]),
        el('ul', {}, [
          each('r', 'state.shown', 'r.id', el('li', { 'data-slot': 'product-reviews-item' }, [
            el('header', {}, [
              el('span', { 'data-slot': 'social-post-avatar', 'aria-hidden': 'true' }, [when('r.avatar', el('img', { ':src': 'r.avatar', alt: '', decoding: 'async' })), text('r.initials')]),
              el('div', {}, [el('b', {}, [text('r.name')]), el('small', {}, [text('r.date')])]),
              el('span', { 'data-slot': 'product-reviews-stars', role: 'img', ':aria-label': 'r.starsLabel' }, [text('r.stars')]),
            ]),
            el('h3', {}, [text('r.title')]),
            el('p', {}, [text('r.text')]),
          ])),
        ]),
        when('state.empty', el('p', { 'data-slot': 'block-note' }, ['No reviews with that rating yet.'])),
      ]),
    ]),
  ]),
  demo: { imports: ['reviewItems'], props: { heading: "'What people say'", subheading: "'Tap a row of stars to read just those.'", reviews: 'reviewItems' }, events: { filter: "e.stars ? `${e.stars} stars` : 'All reviews'" } },
})
