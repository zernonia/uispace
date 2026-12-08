import { defineComponent, el, text, each, when } from '../spec.mjs'

export default defineComponent({
  name: 'StatsCards',
  slug: 'stats-cards',
  block: 'Stats',
  description: 'Stat cards whose numbers count up as they come into view, with a sparkline that draws itself and the change in a coloured pill.',
  controller: { create: 'createStatsCards', from: '@uiverse/core/blocks/stats-cards', types: ['StatCard'] },
  props: [
    { name: 'heading', type: 'string', sync: 'setHeading', optional: true },
    { name: 'items', type: 'StatCard[]', sync: 'setItems' },
  ],
  events: [],
  slots: [],
  mount: 'root',
  template: el('section', { 'data-slot': 'stats-cards', 'data-block': '', ref: 'root', ':data-visible': "state.visible ? '' : undefined" }, [
    when('state.heading', el('header', { 'data-slot': 'block-head' }, [el('h2', {}, [text('state.heading')])])),
    el('ul', { 'data-slot': 'stats-cards-list' }, [
      each('c', 'state.items', 'c.id', el('li', { 'data-slot': 'stats-cards-card', '--i': 'c.index' }, [
        el('p', { 'data-slot': 'stats-cards-label' }, [text('c.label')]),
        el('p', { 'data-slot': 'stats-cards-value' }, [
          el('span', { 'data-slot': 'sr-only' }, [text('c.final')]),
          el('span', { 'aria-hidden': 'true' }, [text('c.text')]),
        ]),
        el('p', { 'data-slot': 'stats-cards-delta', ':data-up': "c.up ? '' : undefined" }, [
          el('span', { 'aria-hidden': 'true' }, [text('c.delta')]),
          el('span', { 'data-slot': 'sr-only' }, [text('c.deltaLabel')]),
        ]),
        el('svg', { 'data-slot': 'stats-cards-spark', viewBox: '0 0 100 32', preserveAspectRatio: 'none', 'aria-hidden': 'true' }, [
          el('path', { 'data-slot': 'stats-cards-area', ':d': 'c.area' }),
          el('path', { 'data-slot': 'stats-cards-line', ':d': 'c.path' }),
        ]),
      ])),
    ]),
  ]),
  demo: { imports: ['statCards'], props: { items: 'statCards' } },
})
