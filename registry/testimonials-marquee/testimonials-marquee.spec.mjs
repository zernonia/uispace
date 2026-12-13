import { defineComponent, el, text, each, when } from '../spec.mjs'

export default defineComponent({
  name: 'TestimonialsMarquee',
  slug: 'testimonials-marquee',
  block: 'Testimonials',
  description: 'Testimonials in two rows drifting in opposite directions; hovering a row eases it to a stop so a quote can be read.',
  controller: { create: 'createTestimonialsMarquee', from: '@uispace/core/blocks/testimonials-marquee', types: ['Testimonial'] },
  props: [
    { name: 'title', type: 'string', sync: 'setTitle' },
    { name: 'items', type: 'Testimonial[]', sync: 'setItems' },
  ],
  events: [],
  slots: [],
  mount: 'root',
  template: el('section', { 'data-slot': 'testimonials-marquee', 'data-block': '', ref: 'root' }, [
    el('header', { 'data-slot': 'block-head' }, [el('h2', {}, [text('state.title')])]),
    each('row', 'state.rows', 'row.id', el('div', { 'data-slot': 'testimonials-marquee-row', ':data-row': 'row.id' }, [
      el('ul', { 'data-slot': 'testimonials-marquee-track' }, [
        each('t', 'row.cards', 't.key', el('li', { 'data-slot': 'testimonials-marquee-card', ':aria-hidden': "t.copy ? 'true' : undefined" }, [
          el('blockquote', {}, [text('t.quote')]),
          el('footer', {}, [
            el('span', { 'data-slot': 'testimonials-marquee-avatar', 'aria-hidden': 'true' }, [when('t.avatar', el('img', { 'data-slot': 'testimonials-marquee-image', ':src': 't.avatar', alt: '', draggable: 'false', decoding: 'async' })), text('t.initials')]),
            el('span', {}, [el('b', {}, [text('t.name')]), el('small', {}, [text('t.role')])]),
          ]),
        ])),
      ]),
    ])),
  ]),
  demo: { imports: ['testimonials'], props: { title: "'Loved by people who ship'", items: 'testimonials' } },
})
