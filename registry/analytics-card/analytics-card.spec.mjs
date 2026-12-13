import { defineComponent, el, text, when, use } from '../spec.mjs'
import DotMap from '../dot-map/dot-map.spec.mjs'

export default defineComponent({
  name: 'AnalyticsCard',
  slug: 'analytics-card',
  block: 'Maps',
  description: 'A compact card with one headline number and its change, over a small dot map of where it comes from.',
  controller: { create: 'createAnalyticsCard', from: '@uispace/core/blocks/analytics-card', types: ['MapPoint', 'GeoInput'] },
  props: [
    { name: 'label', type: 'string', sync: 'setLabel', optional: true },
    { name: 'value', type: 'number', sync: 'setValue' },
    // The value last period, for the change.
    { name: 'previous', type: 'number', sync: 'setPrevious', optional: true },
    // What the change compares with, e.g. "last week".
    { name: 'period', type: 'string', sync: 'setPeriod', optional: true },
    { name: 'geo', type: 'GeoInput', sync: 'setGeo' },
    { name: 'points', type: 'MapPoint[]', sync: 'setPoints' },
  ],
  events: [],
  slots: [],
  mount: 'root',
  template: el('article', { 'data-slot': 'analytics-card', ref: 'root' }, [
    el('header', { 'data-slot': 'analytics-card-head' }, [
      el('small', {}, [text('state.label')]),
      el('p', {}, [
        el('b', {}, [text('state.value')]),
        when('state.delta', el('span', { 'data-slot': 'analytics-card-delta', ':data-dir': 'state.dir' }, [el('span', { 'aria-hidden': 'true' }, [text('state.delta')]), el('span', { 'data-slot': 'sr-only' }, [text('state.deltaText')])])),
      ]),
      when('state.period', el('small', { 'data-slot': 'analytics-card-period' }, ['vs ', text('state.period'), ' · ', text('state.places')])),
    ]),
    el('div', { 'data-slot': 'analytics-card-map' }, [use(DotMap, { ':geo': 'state.geo', ':points': 'state.points', ':top': '0', ':spacing': '11' })]),
  ]),
  demo: { imports: ['worldLand', 'liveVisitors'], props: { label: "'Active users'", value: '12480', previous: '11206', period: "'last week'", geo: 'worldLand', points: 'liveVisitors' } },
})
