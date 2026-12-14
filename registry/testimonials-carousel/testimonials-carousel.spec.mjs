import { defineComponent, el, text, each, when } from '../spec.mjs'

const arrow = (d) => el('svg', { viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', 'stroke-width': '2', 'aria-hidden': 'true' }, [el('path', { d })])

export default defineComponent({
  name: 'TestimonialsCarousel',
  slug: 'testimonials-carousel',
  block: 'Testimonials',
  description: 'One big quote at a time, sliding in from the side you are heading; it moves on by itself and pauses while you read.',
  controller: { create: 'createTestimonialsCarousel', from: '@uispace/core/blocks/testimonials-carousel', types: ['Quote'] },
  props: [
    { name: 'heading', type: 'string', sync: 'setHeading', optional: true },
    { name: 'items', type: 'Quote[]', sync: 'setItems' },
    // Milliseconds each quote stays.
    { name: 'interval', type: 'number', sync: 'setInterval', optional: true },
  ],
  events: [],
  slots: [],
  // What an AI agent may do with it (the agent bridge, @uispace/core/agent).
  agent: {
    actions: {
      next: 'Show the next quote.',
      prev: 'Show the quote before.',
      show: 'Show one quote by its index.',
    },
  },
  mount: 'root',
  template: el('section', { 'data-slot': 'testimonials-carousel', 'data-block': '', ref: 'root', 'aria-roledescription': 'carousel', 'aria-label': 'Testimonials', ':data-direction': 'state.direction' }, [
    when('state.heading', el('header', { 'data-slot': 'block-head' }, [el('h2', {}, [text('state.heading')])])),
    el('div', { 'data-slot': 'testimonials-carousel-stage', ':aria-live': 'state.live' }, [
      each('q', 'state.items', 'q.id', el('div', { 'data-slot': 'testimonials-carousel-slide', role: 'group', 'aria-roledescription': 'slide', ':aria-label': 'q.label', ':data-active': "q.active ? '' : undefined" }, [
        el('blockquote', {}, [el('p', {}, [text('q.quote')])]),
        el('div', { 'data-slot': 'testimonials-carousel-author' }, [
          el('span', { 'data-slot': 'testimonials-carousel-avatar', 'aria-hidden': 'true' }, [when('q.avatar', el('img', { 'data-slot': 'testimonials-carousel-image', ':src': 'q.avatar', alt: '', draggable: 'false', decoding: 'async' })), text('q.initials')]),
          el('span', {}, [el('strong', {}, [text('q.name')]), el('span', {}, [text('q.role')])]),
        ]),
      ])),
    ]),
    el('div', { 'data-slot': 'testimonials-carousel-controls' }, [
      el('button', { type: 'button', 'data-slot': 'testimonials-carousel-arrow', 'aria-label': 'Previous quote', '@click': 'controller.prev()' }, [arrow('m15 18-6-6 6-6')]),
      el('div', { 'data-slot': 'testimonials-carousel-dots' }, [
        each('q', 'state.items', 'q.id', el('button', { type: 'button', 'data-slot': 'testimonials-carousel-dot', ':aria-label': 'q.dot', ':aria-current': "q.active ? 'true' : undefined", '@click': 'controller.show(q.n)' })),
      ]),
      el('button', { type: 'button', 'data-slot': 'testimonials-carousel-arrow', 'aria-label': 'Next quote', '@click': 'controller.next()' }, [arrow('m9 18 6-6-6-6')]),
    ]),
  ]),
  demo: { imports: ['testimonials'], props: { heading: "'Loved by people who ship'", items: 'testimonials' } },
})
