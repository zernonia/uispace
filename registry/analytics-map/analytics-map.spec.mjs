import { defineComponent, el, text, each, use } from '../spec.mjs'
import { section, head, panel } from '../_block-parts.mjs'
import StatCard from '../stat-card/stat-card.spec.mjs'
import DotMap from '../dot-map/dot-map.spec.mjs'
import BarList from '../bar-list/bar-list.spec.mjs'
import DonutChart from '../donut-chart/donut-chart.spec.mjs'

export default defineComponent({
  name: 'AnalyticsMap',
  slug: 'analytics-map',
  block: 'Maps',
  description: 'Live visitors on a dot map of the world, with headline figures, the top countries and the split by device; while live, a visitor arrives every few seconds and lights up where they are.',
  controller: { create: 'createAnalyticsMap', from: '@uispace/maps/blocks/analytics-map', types: ['MapPoint', 'GeoInput', 'BarListItem', 'DonutDatum', 'VisitorFigure'] },
  props: [
    { name: 'heading', type: 'string', sync: 'setHeading', optional: true },
    { name: 'subheading', type: 'string', sync: 'setSubheading', optional: true },
    // TopoJSON or GeoJSON land (world-atlas/land-110m.json is the lightest).
    { name: 'geo', type: 'GeoInput', sync: 'setGeo' },
    // Where visitors are now: places with a value.
    { name: 'visitors', type: 'MapPoint[]', sync: 'setVisitors' },
    { name: 'countries', type: 'BarListItem[]', sync: 'setCountries', optional: true },
    { name: 'devices', type: 'DonutDatum[]', sync: 'setDevices', optional: true },
    // Headline figures; the first counts up as visitors arrive.
    { name: 'figures', type: 'VisitorFigure[]', sync: 'setFigures', optional: true },
    // A visitor arrives every few seconds while true (default true).
    { name: 'live', type: 'boolean', sync: 'setLive', optional: true },
  ],
  events: [{ name: 'visit', type: '{ id: string }', option: 'onVisit' }],
  slots: [],
  // What an AI agent may do with it (the agent bridge, @uispace/core/agent).
  agent: {
    actions: {
      visit: 'Add one more visitor to the map (a demo of live traffic).',
    },
  },
  mount: 'root',
  template: section('analytics-map', [
    head(),
    el('ul', { 'data-slot': 'analytics-map-figures' }, [
      each('f', 'state.figures', 'f.id', el('li', {}, [use(StatCard, { ':label': 'f.label', ':value': 'f.value', ':previous': 'f.previous', ':points': 'f.points', period: 'yesterday' })])),
    ]),
    el('div', { 'data-slot': 'analytics-map-grid' }, [
      panel('map', 'Visitors right now', [use(DotMap, { ':geo': 'state.geo', ':points': 'state.points', label: 'Online' })], { aside: el('span', { 'data-slot': 'analytics-map-live', ':data-on': "state.live ? '' : undefined" }, [el('i', { 'aria-hidden': 'true' }), text('state.liveLabel')]) }),
      el('div', { 'data-slot': 'analytics-map-side' }, [
        panel('countries', 'Top countries', [use(BarList, { ':data': 'state.countries', valueLabel: 'Visitors', ':limit': '6' })]),
        panel('devices', 'Devices', [use(DonutChart, { ':data': 'state.devices', label: 'Sessions' })]),
      ]),
    ]),
  ]),
  demo: { imports: ['worldLand', 'liveVisitors', 'visitorCountries', 'visitorDevices', 'visitorFigures'], props: { heading: "'Who’s on the site'", subheading: "'Live visitors, where they are and what they use.'", geo: 'worldLand', visitors: 'liveVisitors', countries: 'visitorCountries', devices: 'visitorDevices', figures: 'visitorFigures' }, events: { visit: '`Visitor in ${e.id}`' } },
})
