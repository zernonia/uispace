import { defineComponent, el, text, each } from '../spec.mjs'

export default defineComponent({
  name: 'StatsCounters',
  slug: 'stats-counters',
  block: 'Stats',
  description: 'Big numbers that count up from zero when the section scrolls into view, each with a label.',
  controller: { create: 'createStatsCounters', from: '@uiverse/core/blocks/stats-counters', types: ['Stat'] },
  props: [
    { name: 'heading', type: 'string', sync: 'setHeading', optional: true },
    { name: 'subtitle', type: 'string', sync: 'setSubtitle', optional: true },
    { name: 'items', type: 'Stat[]', sync: 'setItems' },
  ],
  events: [],
  slots: [],
  mount: 'root',
  template: el('section', { 'data-slot': 'stats-counters', 'data-block': '', ref: 'root' }, [
    el('header', { 'data-slot': 'block-head' }, [
      el('h2', {}, [text('state.heading')]),
      el('p', {}, [text('state.subtitle')]),
    ]),
    el('dl', { 'data-slot': 'stats-counters-list' }, [
      each('s', 'state.items', 's.id', el('div', { 'data-slot': 'stats-counters-item' }, [
        el('dt', {}, [text('s.label')]),
        el('dd', {}, [el('span', { 'data-slot': 'sr-only' }, [text('s.final')]), el('span', { 'aria-hidden': 'true' }, [text('s.text')])]),
      ])),
    ]),
  ]),
  demo: { imports: ['statList'], props: { heading: "'Numbers that matter'", subtitle: "'What teams see in their first quarter.'", items: 'statList' } },
})
