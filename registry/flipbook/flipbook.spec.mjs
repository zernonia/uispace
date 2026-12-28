import { defineComponent, el, text, each, when, slot } from '../spec.mjs'

const icon = (d) => el('svg', { viewBox: '0 0 16 16', 'aria-hidden': 'true' }, [el('path', { d })])

export default defineComponent({
  name: 'Flipbook',
  slug: 'flipbook',
  description: 'A magazine whose pages fold and curl under your finger. Pull a corner, press a page or use the arrow keys; two pages side by side, or one on a phone.',
  controller: { create: 'createFlipbook', from: '@uispace/core/flipbook', types: ['FlipPage'] },
  props: [
    { name: 'pages', type: 'FlipPage[]', sync: 'setPages' },
    // The page it opens at, from 0.
    { name: 'page', type: 'number', sync: 'setPage', optional: true },
    // A page's width over its height.
    { name: 'ratio', type: 'number', sync: 'setRatio', optional: true },
    { name: 'label', type: 'string', sync: 'setLabel', optional: true },
  ],
  events: [{ name: 'pageChange', type: '{ page: number; pages: number[] }', option: 'onPageChange' }],
  slots: [{ name: 'sheet', arg: { name: 'leaf', type: 'FlipPage' } }],
  agent: { actions: { next: 'Turn to the next page.', previous: 'Turn back a page.', open: 'Open at a page: pass its number, from 0.' } },
  mount: 'root',
  template: el('section', { 'data-slot': 'flipbook', ref: 'root', ':aria-label': 'state.label' }, [
    el('div', { 'data-slot': 'flipbook-stage' }, [
      each('p', 'state.pages', 'p.id', el('article', { 'data-slot': 'flipbook-page', ':data-index': 'state.pages.indexOf(p)', '--tint': "p.color ?? ''", ':data-tinted': "p.color ? '' : undefined", ':data-full': "p.image && !p.text ? '' : undefined" }, [
        slot('sheet', 'p', [
          when('p.image', el('img', { ':src': "p.image ?? ''", ':alt': "p.alt ?? ''", draggable: 'false', decoding: 'async' })),
          when('p.eyebrow || p.title || p.text', el('div', { 'data-slot': 'flipbook-words' }, [
            when('p.eyebrow', el('small', {}, [text("p.eyebrow ?? ''")])),
            when('p.title', el('h3', {}, [text("p.title ?? ''")])),
            when('p.text', el('p', {}, [text("p.text ?? ''")])),
          ])),
        ]),
      ])),
      el('div', { 'data-slot': 'flipbook-paper', 'aria-hidden': 'true' }),
      el('div', { 'data-slot': 'flipbook-cast', 'aria-hidden': 'true' }, [el('i')]),
      el('div', { 'data-slot': 'flipbook-gloss', 'aria-hidden': 'true' }, [el('i')]),
    ]),
    el('footer', { 'data-slot': 'flipbook-foot' }, [
      el('button', { type: 'button', 'data-slot': 'flipbook-step', 'aria-label': 'Previous page', ':disabled': 'state.first', '@click': 'controller.previous()' }, [icon('m9.500 4-4 4 4 4')]),
      el('span', { 'aria-hidden': 'true' }, [text('state.place')]),
      el('span', { 'data-slot': 'sr-only', role: 'status' }, [text('state.said')]),
      el('button', { type: 'button', 'data-slot': 'flipbook-step', 'aria-label': 'Next page', ':disabled': 'state.final', '@click': 'controller.next()' }, [icon('m6.500 4 4 4-4 4')]),
    ]),
  ]),
  demo: { imports: ['northMagazine'], props: { pages: 'northMagazine', page: '3', label: "'North, issue nine'" }, events: { pageChange: '`Page ${e.page + 1}`' } },
})
