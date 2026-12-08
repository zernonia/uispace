import { defineComponent, el, text, each } from '../spec.mjs'

export default defineComponent({
  name: 'FeaturesGrid',
  slug: 'features-grid',
  block: 'Features',
  description: 'A grid of feature cards with icons; a soft light follows the pointer across them, lighting each border as it passes.',
  controller: { create: 'createFeaturesGrid', from: '@uiverse/core/blocks/features-grid', types: ['Feature'] },
  props: [
    { name: 'title', type: 'string', sync: 'setTitle' },
    { name: 'subtitle', type: 'string', sync: 'setSubtitle', optional: true },
    { name: 'items', type: 'Feature[]', sync: 'setItems' },
  ],
  events: [],
  slots: [],
  mount: 'root',
  template: el('section', { 'data-slot': 'features-grid', 'data-block': '', ref: 'root', ':data-visible': "state.visible ? '' : undefined" }, [
    el('header', { 'data-slot': 'block-head' }, [
      el('h2', {}, [text('state.title')]),
      el('p', {}, [text('state.subtitle')]),
    ]),
    el('ul', { 'data-slot': 'features-grid-list' }, [
      each('f', 'state.items', 'f.id', el('li', { 'data-slot': 'features-grid-card', '--i': 'f.index' }, [
        el('span', { 'data-slot': 'features-grid-icon', 'aria-hidden': 'true' }, [text('f.icon')]),
        el('h3', {}, [text('f.title')]),
        el('p', {}, [text('f.text')]),
      ])),
    ]),
  ]),
  demo: { imports: ['featureList'], props: { title: "'Everything moves the way it should'", subtitle: "'Springs, gestures and physics, shared across every framework.'", items: 'featureList' } },
})
