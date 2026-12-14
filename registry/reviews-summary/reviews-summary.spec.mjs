import { defineComponent, el, text, each, when } from '../spec.mjs'

export default defineComponent({
  name: 'ReviewsSummary',
  slug: 'reviews-summary',
  block: 'Testimonials',
  description: 'Product reviews: the average and a bar per star count that grow in and filter the reviews when chosen, each review with a Helpful count.',
  controller: { create: 'createReviewsSummary', from: '@uispace/core/blocks/reviews-summary', types: ['Review'] },
  props: [
    { name: 'heading', type: 'string', sync: 'setHeading', optional: true },
    { name: 'reviews', type: 'Review[]', sync: 'setReviews' },
  ],
  events: [{ name: 'helpful', type: '{ id: string }', option: 'onHelpful' }],
  slots: [],
  // What an AI agent may do with it (the agent bridge, @uispace/core/agent).
  agent: {
    actions: {
      filter: 'Show only reviews with this many stars (1 to 5). The same number again shows every review.',
      helpful: 'Mark a review helpful: pass its id.',
    },
  },
  mount: 'root',
  template: el('section', { 'data-slot': 'reviews-summary', 'data-block': '', ref: 'root', ':data-visible': "state.visible ? '' : undefined" }, [
    el('aside', { 'data-slot': 'reviews-summary-side' }, [
      el('h2', {}, [text('state.heading')]),
      el('p', { 'data-slot': 'reviews-summary-avg' }, [el('b', {}, [text('state.avg')]), el('span', { 'data-slot': 'reviews-summary-stars', role: 'img', ':aria-label': 'state.starsLabel', '--fill': 'state.fill' }), el('small', {}, [text('state.total')])]),
      el('ul', { 'data-slot': 'reviews-summary-bars' }, [
        each('b', 'state.bars', 'b.id', el('li', {}, [el('button', { type: 'button', ':aria-pressed': "b.on ? 'true' : 'false'", '--pct': 'b.pct', '--i': 'b.i', '@click': 'controller.filter(b.s)' }, [el('span', { 'aria-hidden': 'true' }, [text('b.s'), ' ★']), el('i', { 'aria-hidden': 'true' }), el('small', { 'aria-hidden': 'true' }, [text('b.n')]), el('span', { 'data-slot': 'sr-only' }, [text('b.label')])])])),
      ]),
    ]),
    el('ul', { 'data-slot': 'reviews-summary-list', 'aria-live': 'polite' }, [
      each('r', 'state.reviews', 'r.id', el('li', { 'data-slot': 'reviews-summary-review', '--i': 'r.i' }, [
        el('p', { 'data-slot': 'reviews-summary-head' }, [el('span', { 'data-slot': 'reviews-summary-stars', role: 'img', ':aria-label': 'r.starsLabel', '--fill': 'r.stars' }), el('b', {}, [text('r.title')])]),
        el('p', {}, [text('r.text')]),
        el('p', { 'data-slot': 'reviews-summary-meta' }, [
          el('span', {}, [text('r.author'), ' · ', text('r.date'), when('r.verified', el('em', {}, ['Verified']))]),
          el('button', { type: 'button', ':aria-pressed': "r.helped ? 'true' : 'false'", '@click': 'controller.helpful(r.id)' }, [text('r.count')]),
        ]),
      ])),
    ]),
  ]),
  demo: { imports: ['productReviews'], props: { reviews: 'productReviews' }, events: { helpful: '`Helpful: ${e.id}`' } },
})
