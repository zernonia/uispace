import { defineComponent, el, text } from '../spec.mjs'

export default defineComponent({
  name: 'StatCard',
  slug: 'stat-card',
  description: 'A stat card: a figure, its change against the last period coloured by whether up is good, and a sparkline that draws itself in.',
  controller: { create: 'createStatCard', from: '@uispace/core/stat-card', types: [] },
  props: [
    { name: 'label', type: 'string', sync: 'setLabel' },
    { name: 'value', type: 'number', sync: 'setValue' },
    { name: 'previous', type: 'number', sync: 'setPrevious', optional: true },
    { name: 'format', type: "'number' | 'currency' | 'percent'", sync: 'setFormat', optional: true },
    { name: 'currency', type: 'string', sync: 'setCurrency', optional: true },
    { name: 'points', type: 'number[]', sync: 'setPoints', optional: true },
    // Whether a rise is good news ('up', revenue) or bad ('down', churn).
    { name: 'better', type: "'up' | 'down'", sync: 'setBetter', optional: true },
    { name: 'period', type: 'string', sync: 'setPeriod', optional: true },
  ],
  events: [],
  slots: [],
  mount: 'root',
  template: el('article', { 'data-slot': 'stat-card', ref: 'root', ':data-visible': "state.visible ? '' : undefined", ':data-tone': 'state.tone' }, [
    el('p', { 'data-slot': 'stat-card-label' }, [text('state.label')]),
    el('p', { 'data-slot': 'stat-card-value' }, [text('state.display')]),
    el('p', { 'data-slot': 'stat-card-delta', ':data-dir': 'state.dir' }, [el('b', { 'aria-hidden': 'true' }, [text('state.delta')]), el('span', { 'aria-hidden': 'true' }, [text('state.period')]), el('span', { 'data-slot': 'sr-only' }, [text('state.deltaText')])]),
    el('svg', { 'data-slot': 'stat-card-spark', viewBox: '0 0 100 40', preserveAspectRatio: 'none', 'aria-hidden': 'true' }, [
      el('path', { 'data-slot': 'stat-card-area', ':d': 'state.area' }),
      el('path', { 'data-slot': 'stat-card-line', ':d': 'state.line', pathLength: '1' }),
    ]),
  ]),
  demo: { props: { label: "'Monthly revenue'", value: '48210', previous: '42380', format: "'currency'", points: '[31, 34, 33, 38, 36, 41, 39, 44, 43, 48]' } },
})
