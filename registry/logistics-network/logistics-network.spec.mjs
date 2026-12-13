import { defineComponent, el, text, each, when, use } from '../spec.mjs'
import { section, head, panel } from '../_block-parts.mjs'
import FlowMap from '../flow-map/flow-map.spec.mjs'
import BarList from '../bar-list/bar-list.spec.mjs'

export default defineComponent({
  name: 'LogisticsNetwork',
  slug: 'logistics-network',
  block: 'Maps',
  description: 'Freight between a country’s hubs on a flow map, each lane as thick as its volume, with the network’s figures and its busiest lanes in a sidebar.',
  controller: { create: 'createLogisticsNetwork', from: '@uispace/core/blocks/logistics-network', types: ['MapPoint', 'MapFlow', 'GeoInput', 'NetworkFigure'] },
  props: [
    { name: 'heading', type: 'string', sync: 'setHeading', optional: true },
    { name: 'subheading', type: 'string', sync: 'setSubheading', optional: true },
    // The country (or region) as TopoJSON or GeoJSON: the map fits it.
    { name: 'geo', type: 'GeoInput', sync: 'setGeo' },
    { name: 'hubs', type: 'MapPoint[]', sync: 'setHubs' },
    // Lanes between hubs, by id, with their volume.
    { name: 'lanes', type: 'MapFlow[]', sync: 'setLanes' },
    { name: 'figures', type: 'NetworkFigure[]', sync: 'setFigures', optional: true },
    // What the volumes count (default Shipments).
    { name: 'unit', type: 'string', sync: 'setUnit', optional: true },
  ],
  events: [],
  slots: [],
  mount: 'root',
  template: section('logistics-network', [
    head(),
    el('div', { 'data-slot': 'logistics-network-grid' }, [
      panel('map', 'Lanes this week', [use(FlowMap, { ':geo': 'state.geo', ':points': 'state.hubs', ':flows': 'state.lanes', ':label': 'state.unit', projection: 'mercator' })]),
      el('aside', { 'data-slot': 'logistics-network-side', 'aria-label': 'Network figures' }, [
        el('dl', { 'data-slot': 'block-figures', 'data-cards': '' }, [each('f', 'state.figures', 'f.id', el('div', {}, [el('dt', {}, [text('f.label')]), el('dd', {}, [text('f.value'), when('f.note', el('small', {}, [text('f.note')]))])]))]),
        panel('lanes', 'Busiest lanes', [use(BarList, { ':data': 'state.busiest', ':valueLabel': 'state.unit', ':limit': '6' })]),
      ]),
    ]),
  ]),
  demo: { imports: ['usLand', 'usHubs', 'usLanes', 'networkFigures'], props: { heading: "'Freight network'", subheading: "'Shipments between our hubs this week.'", geo: 'usLand', hubs: 'usHubs', lanes: 'usLanes', figures: 'networkFigures' } },
})
