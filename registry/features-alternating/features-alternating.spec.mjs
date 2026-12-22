import { defineComponent, el, text, each, when } from '../spec.mjs'

export default defineComponent({
  name: 'FeaturesAlternating',
  slug: 'features-alternating',
  block: 'Features',
  description: 'Features in rows that swap sides, words on one side and a picture or a chart on the other, each row sliding in from its own side.',
  controller: { create: 'createFeaturesAlternating', from: '@uispace/core/blocks/features-alternating', types: ['FeatureRow'] },
  props: [
    { name: 'heading', type: 'string', sync: 'setHeading', optional: true },
    { name: 'items', type: 'FeatureRow[]', sync: 'setItems' },
  ],
  events: [],
  slots: [],
  mount: 'root',
  template: el('section', { 'data-slot': 'features-alternating', 'data-block': '', ref: 'root' }, [
    when('state.heading', el('header', { 'data-slot': 'block-head' }, [el('h2', {}, [text('state.heading')])])),
    el('div', { 'data-slot': 'features-alternating-list' }, [
      each('r', 'state.rows', 'r.id', el('article', { 'data-slot': 'features-alternating-row', ':data-id': 'r.id', ':data-flip': "r.flip ? '' : undefined", ':data-visible': "r.visible ? '' : undefined" }, [
        el('div', { 'data-slot': 'features-alternating-copy' }, [
          when('r.eyebrow', el('p', { 'data-slot': 'features-alternating-eyebrow' }, [text('r.eyebrow')])),
          el('h3', {}, [text('r.title')]),
          el('p', {}, [text('r.text')]),
          el('ul', {}, [each('p', 'r.points', 'p.id', el('li', {}, [text('p.text')]))]),
        ]),
        when('r.image', el('img', { 'data-slot': 'features-alternating-image', ':src': 'r.image', ':alt': 'r.alt', draggable: 'false', decoding: 'async' }), el('div', { 'data-slot': 'features-alternating-art', 'aria-hidden': 'true' }, [
          el('div', { 'data-slot': 'features-alternating-bars' }, [each('b', 'r.bars', 'b.id', el('span', { '--h': 'b.h', '--i': 'b.i' }))]),
        ])),
      ])),
    ]),
  ]),
  demo: { imports: ['featureRows'], props: { heading: "'Built for the details'", items: 'featureRows' } },
})
