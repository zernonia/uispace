import { defineComponent, el, text, each, when } from '../spec.mjs'

export default defineComponent({
  name: 'Spotlight',
  slug: 'spotlight',
  description: 'A grid of cards a soft light follows across, lighting borders and surfaces as it passes.',
  controller: { create: 'createSpotlight', from: '@uispace/core/spotlight', types: ['SpotlightItem'] },
  props: [{ name: 'items', type: 'SpotlightItem[]', sync: 'setItems' }],
  events: [],
  slots: [],
  mount: 'root',
  template: el('div', { 'data-slot': 'spotlight', ref: 'root' }, [
    each('item', 'state.items', 'item.id',
      el('article', { 'data-slot': 'spotlight-card' }, [
        when('item.icon', el('span', { 'data-slot': 'spotlight-icon', 'aria-hidden': 'true', ':data-hue': "item.hue === undefined ? undefined : ''", '--hue': 'item.hue ?? 0' }, [text("item.icon ?? ''")])),
        el('h3', { 'data-slot': 'spotlight-title' }, [text('item.title')]),
        when('item.body', el('p', { 'data-slot': 'spotlight-body' }, [text('item.body')])),
      ])),
  ]),
  demo: { imports: ['features'], props: { items: 'features' } },
})
