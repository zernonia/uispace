import { defineComponent, el, text, each, when } from '../spec.mjs'

export default defineComponent({
  name: 'FeaturesBento',
  slug: 'features-bento',
  block: 'Features',
  description: 'A bento grid of feature tiles in different sizes that rise in one after another as the section comes into view.',
  controller: { create: 'createFeaturesBento', from: '@uispace/core/blocks/features-bento', types: ['BentoTile'] },
  props: [
    { name: 'title', type: 'string', sync: 'setTitle' },
    { name: 'subtitle', type: 'string', sync: 'setSubtitle', optional: true },
    { name: 'items', type: 'BentoTile[]', sync: 'setItems' },
  ],
  events: [],
  slots: [],
  mount: 'root',
  template: el('section', { 'data-slot': 'features-bento', 'data-block': '', ref: 'root', ':data-visible': "state.visible ? '' : undefined" }, [
    el('header', { 'data-slot': 'block-head' }, [
      el('h2', {}, [text('state.title')]),
      el('p', {}, [text('state.subtitle')]),
    ]),
    el('div', { 'data-slot': 'features-bento-grid' }, [
      each('t', 'state.items', 't.id', el('article', { 'data-slot': 'features-bento-tile', ':data-size': 't.size', '--i': 't.index' }, [
        when('t.stat', el('strong', { 'data-slot': 'features-bento-stat' }, [text('t.stat')])),
        el('h3', {}, [text('t.title')]),
        el('p', {}, [text('t.text')]),
      ])),
    ]),
  ]),
  demo: { imports: ['bentoTiles'], props: { title: "'Built for the details'", subtitle: "'The parts of a UI kit you usually have to write yourself.'", items: 'bentoTiles' } },
})
