import { defineComponent, el, text, use } from '../spec.mjs'
import { section, head, panel } from '../_block-parts.mjs'
import PillTabs from '../pill-tabs/pill-tabs.spec.mjs'
import ChoroplethMap from '../choropleth-map/choropleth-map.spec.mjs'
import BarList from '../bar-list/bar-list.spec.mjs'

export default defineComponent({
  name: 'ChoroplethReport',
  slug: 'choropleth-report',
  block: 'Maps',
  description: 'A metric by country on a choropleth, with tabs that switch the metric and the leading countries ranked beside the map.',
  controller: { create: 'createChoroplethReport', from: '@uispace/maps/blocks/choropleth-report', types: ['GeoInput', 'MapValue', 'MapMetric'] },
  props: [
    { name: 'heading', type: 'string', sync: 'setHeading', optional: true },
    { name: 'subheading', type: 'string', sync: 'setSubheading', optional: true },
    { name: 'geo', type: 'GeoInput', sync: 'setGeo' },
    // Each metric: id, label, data ({ id, value } by country name) and optional format and tint.
    { name: 'metrics', type: 'MapMetric[]', sync: 'setMetrics' },
    { name: 'metric', type: 'string', sync: 'setMetric', optional: true },
    // How many countries the ranking shows (default 6).
    { name: 'top', type: 'number', sync: 'setTop', optional: true },
  ],
  events: [{ name: 'metricChange', type: '{ id: string }', option: 'onMetricChange' }],
  slots: [],
  // What an AI agent may do with it (the agent bridge, @uispace/core/agent).
  agent: {
    actions: {
      metric: 'Switch the metric on the map: pass its id.',
    },
  },
  mount: 'root',
  template: section('choropleth-report', [
    head(),
    el('div', { 'data-slot': 'choropleth-report-bar' }, [
      use(PillTabs, { ':items': 'state.tabs', ':value': 'state.metricId', '@change': 'controller.metric($event.item.id)' }),
      el('small', {}, [text('state.best')]),
    ]),
    el('div', { 'data-slot': 'choropleth-report-grid' }, [
      panel('map', 'By country', [use(ChoroplethMap, { ':geo': 'state.geo', ':data': 'state.data', ':label': 'state.label', ':format': 'state.format', ':tint': 'state.tint' })], { aside: el('small', { 'data-slot': 'block-note' }, [text('state.countries')]) }),
      panel('rank', 'Leaders', [el('p', { 'data-slot': 'block-note' }, [text('state.rankTitle')]), use(BarList, { ':data': 'state.top', ':limit': 'state.topCount', ':valueLabel': 'state.label', ':format': 'state.format' })]),
    ]),
  ]),
  demo: { imports: ['worldAtlas', 'countryMetrics'], props: { heading: "'Where the sales come from'", subheading: "'Switch the metric: the map and the ranking follow.'", geo: 'worldAtlas', metrics: 'countryMetrics' }, events: { metricChange: '`Metric: ${e.id}`' } },
})
