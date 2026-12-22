import { defineComponent, el, text, each } from '../spec.mjs'

export default defineComponent({
  name: 'FooterColumns',
  slug: 'footer-columns',
  block: 'Footer',
  description: 'A footer with the brand and a line about it, columns of links, and a bottom row with the legal line and social links.',
  controller: { create: 'createFooterColumns', from: '@uispace/core/blocks/footer-columns', types: ['FooterColumn'] },
  props: [
    { name: 'brand', type: 'string', sync: 'setBrand' },
    { name: 'tagline', type: 'string', sync: 'setTagline', optional: true },
    { name: 'columns', type: 'FooterColumn[]', sync: 'setColumns' },
    { name: 'legal', type: 'string', sync: 'setLegal', optional: true },
    // The networks to link: GitHub, X, YouTube, Instagram, LinkedIn.
    { name: 'social', type: 'string[]', sync: 'setSocial', optional: true },
  ],
  events: [],
  slots: [],
  mount: 'root',
  template: el('footer', { 'data-slot': 'footer-columns', 'data-block': '', ref: 'root' }, [
    el('div', { 'data-slot': 'footer-columns-top' }, [
      el('div', { 'data-slot': 'footer-columns-brand' }, [
        el('b', {}, [el('i', { 'aria-hidden': 'true' }), text('state.brand')]),
        el('p', {}, [text('state.tagline')]),
      ]),
      each('c', 'state.columns', 'c.id', el('nav', { 'data-slot': 'footer-columns-column', ':aria-label': 'c.title' }, [
        el('h3', {}, [text('c.title')]),
        el('ul', {}, [each('l', 'c.links', 'l', el('li', {}, [el('a', { ':href': "'#' + l.toLowerCase().replace(/\\s+/g, '-')" }, [text('l')])]))]),
      ])),
    ]),
    el('div', { 'data-slot': 'footer-columns-bottom' }, [
      el('small', {}, [text('state.legal')]),
      el('span', { 'data-slot': 'footer-columns-social' }, [
        each('n', 'state.social', 'n', el('a', { ':href': "'#' + n.toLowerCase()", ':aria-label': 'n', ':data-icon': 'n.toLowerCase()' })),
      ]),
    ]),
  ]),
  demo: { imports: ['footerColumns'], props: { brand: "'Northwind'", tagline: "'Interfaces that move the way people expect.'", columns: 'footerColumns', legal: "'© 2026 Northwind Labs All rights reserved.'" } },
})
