import { defineComponent, el, text, each, use } from '../spec.mjs'
import { section, head, panel } from '../_block-parts.mjs'
import TileMap from '../tile-map/tile-map.spec.mjs'
import Status from '../status/status.spec.mjs'
import UptimeBars from '../uptime-bars/uptime-bars.spec.mjs'

export default defineComponent({
  name: 'UptimeMonitor',
  slug: 'uptime-monitor',
  block: 'Maps',
  description: 'A status map of edge locations, each pin coloured by its health, beside a list of every location with its latency and uptime; choosing one on the map or in the list opens it in both, with its last 90 days.',
  controller: { create: 'createUptimeMonitor', from: '@uispace/core/blocks/uptime-monitor', types: ['EdgeRegion', 'EdgeHealth', 'Day'] },
  props: [
    { name: 'heading', type: 'string', sync: 'setHeading', optional: true },
    { name: 'subheading', type: 'string', sync: 'setSubheading', optional: true },
    // Locations: id, label, lng, lat, health (up, degraded or down), latency (ms), uptime (%) and optional days for the history.
    { name: 'regions', type: 'EdgeRegion[]', sync: 'setRegions' },
    { name: 'selected', type: 'string', sync: 'setSelected', optional: true },
  ],
  events: [{ name: 'select', type: '{ id: string }', option: 'onSelect' }],
  slots: [],
  // What an AI agent may do with it (the agent bridge, @uispace/core/agent).
  agent: {
    actions: {
      select: 'Choose a location, in the list and on the map: pass its id.',
    },
  },
  mount: 'root',
  template: section('uptime-monitor', [
    head(),
    el('div', { 'data-slot': 'uptime-monitor-bar' }, [use(Status, { ':status': 'state.overallStatus', ':label': 'state.overall' }), el('small', {}, [text('state.summary')])]),
    el('div', { 'data-slot': 'uptime-monitor-grid' }, [
      panel('map', 'Edge network', [use(TileMap, { ':markers': 'state.markers', ':selected': 'state.selected', ':zoom': '0.85', ':center': '[30, 18]', '@select': 'controller.fromMap($event.id)' })]),
      panel('list', 'Locations', [
        el('ul', { 'data-slot': 'uptime-monitor-list' }, [
          each('r', 'state.rows', 'r.id', el('li', {}, [el('button', { type: 'button', ':aria-pressed': "r.on ? 'true' : 'false'", ':data-status': 'r.status', '@click': 'controller.select(r.id)' }, [
            el('i', { 'aria-hidden': 'true' }),
            el('span', {}, [el('b', {}, [text('r.label')]), el('small', {}, [text('r.word')])]),
            el('span', { 'data-slot': 'uptime-monitor-nums' }, [el('b', {}, [text('r.latency')]), el('small', {}, [text('r.uptime')])]),
          ])])),
        ]),
      ]),
    ]),
    panel('history', 'History', [el('p', { 'data-slot': 'block-note' }, [text('state.historyTitle')]), use(UptimeBars, { ':services': 'state.services' })]),
  ]),
  demo: { imports: ['edgeRegions'], props: { heading: "'Edge network status'", subheading: "'Every location, its health and how fast it answers.'", regions: 'edgeRegions' }, events: { select: '`Location: ${e.id}`' } },
})
