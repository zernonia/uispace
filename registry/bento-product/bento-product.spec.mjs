import { defineComponent, el, text, each, when } from '../spec.mjs'

const line = (extra = []) => el('li', { 'data-slot': 'bento-product-line', '--i': 'l.index', ':data-tone': 'l.tone' }, [el('i', { 'aria-hidden': 'true' }, [text('l.avatar')]), el('span', {}, [text('l.label')]), when('l.meta', el('small', {}, [text('l.meta')])), ...extra])

export default defineComponent({
  name: 'BentoProduct',
  slug: 'bento-product',
  block: 'Features',
  description: 'A bento of product moments: each card carries a fragment of real interface — a number counting up, bars growing, a command palette typing, a list and a feed filling in — as the grid scrolls into view.',
  controller: { create: 'createBentoProduct', from: '@uiverse/core/blocks/bento-product', types: ['BentoCard'] },
  props: [
    { name: 'eyebrow', type: 'string', sync: 'setEyebrow', optional: true },
    { name: 'title', type: 'string', sync: 'setTitle' },
    { name: 'subtitle', type: 'string', sync: 'setSubtitle', optional: true },
    // Cards: id, eyebrow, title, text and a kind (metric, bars, command, list, activity) with its data.
    { name: 'cards', type: 'BentoCard[]', sync: 'setCards' },
  ],
  events: [],
  slots: [],
  mount: 'root',
  template: el('section', { 'data-slot': 'bento-product', 'data-block': '', ref: 'root', ':data-visible': "state.visible ? '' : undefined" }, [
    el('header', { 'data-slot': 'bento-product-head' }, [
      when('state.eyebrow', el('p', { 'data-slot': 'block-eyebrow' }, [text('state.eyebrow')])),
      el('h2', {}, [text('state.title')]),
      when('state.subtitle', el('p', {}, [text('state.subtitle')])),
    ]),
    el('ul', { 'data-slot': 'bento-product-grid' }, [
      each('c', 'state.cards', 'c.id', el('li', { 'data-slot': 'bento-product-card', ':data-kind': 'c.kind', '--i': 'c.index' }, [
        el('div', { 'data-slot': 'bento-product-ui', 'aria-hidden': 'true' }, [
          when("c.kind === 'metric'", el('div', { 'data-slot': 'bento-product-metric' }, [el('b', {}, [text('c.figure')]), el('small', {}, [text('c.caption')])])),
          when("c.kind === 'bars'", el('div', { 'data-slot': 'bento-product-bars' }, [
            el('div', {}, [each('b', 'c.bars', 'b.id', el('span', { '--h': 'b.h', '--i': 'b.index', ':data-last': "b.last ? '' : undefined" }))]),
            el('small', {}, [text('c.caption')]),
          ])),
          when("c.kind === 'command'", el('div', { 'data-slot': 'bento-product-command' }, [
            el('p', { 'data-slot': 'bento-product-query' }, [el('kbd', {}, ['⌘K']), el('span', {}, [text('c.typed')]), el('i')]),
            el('ul', {}, [each('l', 'c.lines', 'l.id', line([el('kbd', {}, ['↵'])]))]),
          ])),
          when("c.kind === 'list' || c.kind === 'activity'", el('ul', { 'data-slot': 'bento-product-list' }, [each('l', 'c.lines', 'l.id', line())])),
        ]),
        el('div', { 'data-slot': 'bento-product-copy' }, [
          when('c.eyebrow', el('p', { 'data-slot': 'bento-product-eyebrow' }, [text('c.eyebrow')])),
          el('h3', {}, [text('c.title')]),
          el('p', {}, [text('c.text')]),
        ]),
      ])),
    ]),
  ]),
  demo: { imports: ['ledgerBento'], props: { eyebrow: "'Why studios switch'", title: "'Less admin. Same invoices, fewer emails.'", cards: 'ledgerBento' } },
})
