import { defineComponent, el, text, each, when } from '../spec.mjs'

export default defineComponent({
  name: 'TestimonialsGrid',
  slug: 'testimonials-grid',
  block: 'Testimonials',
  description: 'A wall of reviews in staggered columns, each with its stars; a button brings in the rest, rising into place one by one.',
  controller: { create: 'createTestimonialsGrid', from: '@uispace/core/blocks/testimonials-grid', types: ['Review'] },
  props: [
    { name: 'title', type: 'string', sync: 'setTitle' },
    { name: 'subtitle', type: 'string', sync: 'setSubtitle', optional: true },
    { name: 'items', type: 'Review[]', sync: 'setItems' },
    // How many reviews show before "Show more".
    { name: 'limit', type: 'number', sync: 'setLimit', optional: true },
  ],
  events: [],
  slots: [],
  // What an AI agent may do with it (the agent bridge, @uispace/core/agent).
  agent: {
    actions: {
      showAll: 'Show the rest of the reviews.',
    },
  },
  mount: 'root',
  template: el('section', { 'data-slot': 'testimonials-grid', 'data-block': '', ref: 'root', ':data-visible': "state.visible ? '' : undefined" }, [
    el('header', { 'data-slot': 'block-head' }, [el('h2', {}, [text('state.title')]), el('p', {}, [text('state.subtitle')])]),
    el('div', { 'data-slot': 'testimonials-grid-wall' }, [
      each('c', 'state.cards', 'c.id', el('figure', { 'data-slot': 'testimonials-grid-card', '--i': 'c.index' }, [
        el('p', { 'data-slot': 'testimonials-grid-stars' }, [el('span', { 'aria-hidden': 'true' }, [text('c.stars')]), el('span', { 'data-slot': 'sr-only' }, [text('c.rated')])]),
        el('blockquote', {}, [el('p', {}, [text('c.quote')])]),
        el('figcaption', {}, [
          el('span', { 'data-slot': 'testimonials-grid-avatar', 'aria-hidden': 'true' }, [when('c.avatar', el('img', { 'data-slot': 'testimonials-grid-image', ':src': 'c.avatar', alt: '', draggable: 'false', decoding: 'async' })), text('c.initials')]),
          el('span', {}, [el('strong', {}, [text('c.name')]), el('span', {}, [text('c.role')])]),
        ]),
      ])),
    ]),
    when('state.more', el('div', { 'data-slot': 'testimonials-grid-more' }, [el('button', { type: 'button', 'data-slot': 'button', 'data-variant': 'outline', '@click': 'controller.showAll()' }, [text('state.rest')])])),
  ]),
  demo: { imports: ['reviews'], props: { title: "'What people say'", subtitle: "'Reviews from teams using uispace in production.'", items: 'reviews' } },
})
