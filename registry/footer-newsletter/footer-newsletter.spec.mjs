import { defineComponent, el, text, each, when } from '../spec.mjs'

export default defineComponent({
  name: 'FooterNewsletter',
  slug: 'footer-newsletter',
  block: 'Footer',
  description: 'A footer led by a newsletter sign-up that shakes on a bad address and thanks you on a good one, then link columns and a back-to-top button.',
  controller: { create: 'createFooterNewsletter', from: '@uispace/core/blocks/footer-newsletter', types: ['FooterColumn'] },
  props: [
    { name: 'brand', type: 'string', sync: 'setBrand' },
    { name: 'tagline', type: 'string', sync: 'setTagline', optional: true },
    { name: 'columns', type: 'FooterColumn[]', sync: 'setColumns' },
    { name: 'note', type: 'string', sync: 'setNote', optional: true },
    { name: 'heading', type: 'string', sync: 'setHeading', optional: true },
    { name: 'text', type: 'string', sync: 'setText', optional: true },
    { name: 'placeholder', type: 'string', sync: 'setPlaceholder', optional: true },
  ],
  events: [
    { name: 'subscribe', type: '{ email: string }', option: 'onSubscribe' },
    { name: 'navigate', type: '{ label: string }', option: 'onNavigate' },
  ],
  slots: [],
  // What an AI agent may do with it (the agent bridge, @uispace/core/agent).
  agent: {
    actions: {
      navigate: 'Follow a footer link: pass its label.',
      top: 'Scroll back to the top of the page.',
    },
  },
  mount: 'root',
  template: el('footer', { 'data-slot': 'footer-newsletter', 'data-block': '', ref: 'root', ':data-visible': "state.visible ? '' : undefined" }, [
    el('div', { 'data-slot': 'footer-newsletter-signup' }, [
      el('div', {}, [el('h2', {}, [text('state.heading')]), when('state.text', el('p', {}, [text('state.text')]))]),
      when('!state.done',
        el('form', { 'data-slot': 'footer-newsletter-form', novalidate: '' }, [
          el('input', { type: 'email', name: 'email', autocomplete: 'email', ':placeholder': 'state.placeholder', 'aria-label': 'Email address', ':aria-invalid': "state.error ? 'true' : undefined" }),
          el('button', { type: 'submit', 'data-slot': 'button', 'data-variant': 'solid' }, ['Subscribe']),
          el('small', { 'aria-live': 'polite' }, [text('state.error')]),
        ]),
        el('p', { 'data-slot': 'footer-newsletter-thanks', role: 'status' }, [el('i', { 'aria-hidden': 'true' }), 'Thanks! Check your inbox to confirm.'])),
    ]),
    el('div', { 'data-slot': 'footer-newsletter-links' }, [
      el('div', { 'data-slot': 'footer-newsletter-brand' }, [el('p', {}, [el('i', { 'aria-hidden': 'true' }, [text('state.mark')]), el('b', {}, [text('state.brand')])]), el('p', {}, [text('state.tagline')])]),
      each('c', 'state.columns', 'c.id', el('nav', { ':aria-label': 'c.title', '--i': 'c.i' }, [
        el('h3', {}, [text('c.title')]),
        el('ul', {}, [each('l', 'c.links', 'l.id', el('li', {}, [el('button', { type: 'button', '@click': 'controller.navigate(l.t)' }, [text('l.t')])]))]),
      ])),
    ]),
    el('div', { 'data-slot': 'footer-newsletter-bottom' }, [
      el('small', {}, ['© ', text('state.year'), ' ', text('state.brand'), when('state.note', el('span', {}, [' · ', text('state.note')]))]),
      el('button', { type: 'button', 'data-slot': 'footer-newsletter-top', '@click': 'controller.top()' }, ['Back to top', el('i', { 'aria-hidden': 'true' })]),
    ]),
  ]),
  demo: { imports: ['newsletterColumns'], props: { brand: "'uispace'", tagline: "'Motion-first components for every framework.'", columns: 'newsletterColumns', note: "'Made in Kuala Lumpur'", heading: "'Get the monthly drop'", text: "'New components, blocks and the stories behind them. One email a month.'" }, events: { subscribe: '`Subscribed ${e.email}`', navigate: '`Go to ${e.label}`' } },
})
