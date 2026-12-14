import { defineComponent, el, text, each } from '../spec.mjs'

export default defineComponent({
  name: 'RatingSummary',
  slug: 'rating-summary',
  description: 'A ratings summary: the average with partly filled stars and a bar per star that grows in; choosing a bar filters the reviews by it.',
  controller: { create: 'createRatingSummary', from: '@uispace/core/rating-summary', types: [] },
  props: [
    // How many reviews gave 5, 4, 3, 2 and 1 stars, in that order.
    { name: 'counts', type: 'number[]', sync: 'setCounts' },
    { name: 'label', type: 'string', sync: 'setLabel', optional: true },
  ],
  events: [{ name: 'filter', type: '{ stars: number | null }', option: 'onFilter' }],
  slots: [],
  // What an AI agent may do with it (the agent bridge, @uispace/core/agent).
  agent: {"actions": {"filter": "Show only reviews with this many stars (1 to 5). The same number again shows every review."}},
  mount: 'root',
  template: el('section', { 'data-slot': 'rating-summary', ref: 'root', ':data-visible': "state.visible ? '' : undefined" }, [
    el('div', { 'data-slot': 'rating-summary-score' }, [
      el('b', {}, [text('state.average')]),
      el('span', { 'data-slot': 'rating-summary-stars', role: 'img', ':aria-label': 'state.aria' }, [
        each('s', 'state.stars', 's.id', el('i', { '--fill': 's.fill' })),
      ]),
      el('small', {}, [text('state.total')]),
    ]),
    el('ul', { 'data-slot': 'rating-summary-bars' }, [
      each('r', 'state.rows', 'r.stars', el('li', { '--i': 'r.i' }, [
        el('button', { type: 'button', 'data-slot': 'rating-summary-row', ':aria-pressed': "r.on ? 'true' : 'false'", '@click': 'controller.filter(r.stars)' }, [
          el('span', {}, [text('r.label')]),
          el('span', { 'data-slot': 'rating-summary-track', 'aria-hidden': 'true' }, [el('span', { 'data-slot': 'rating-summary-fill', '--pct': 'r.pct' })]),
          el('span', { 'data-slot': 'rating-summary-count' }, [text('r.share')]),
        ]),
      ])),
    ]),
  ]),
  demo: { props: { counts: '[812, 241, 64, 19, 23]' }, events: { filter: "e.stars ? `Showing ${e.stars}-star reviews` : 'Showing every review'" } },
})
