import { defineComponent, el, text, each, when } from '../spec.mjs'

export default defineComponent({
  name: 'FlowMap',
  slug: 'flow-map',
  description: 'Places on a world map joined by arcs as thick as their flow, each with a light running along it: pointing at a place lights its routes and totals them, pointing at an arc shows its value.',
  controller: { create: 'createFlowMap', from: '@uispace/core/flow-map', types: ['MapPoint', 'MapFlow', 'GeoInput', 'MapProjection'] },
  props: [
    // TopoJSON (world-atlas works as is) or a GeoJSON FeatureCollection, drawn as the land.
    { name: 'geo', type: 'GeoInput', sync: 'setGeo' },
    { name: 'points', type: 'MapPoint[]', sync: 'setPoints' },
    // Flows between points, by id.
    { name: 'flows', type: 'MapFlow[]', sync: 'setFlows' },
    { name: 'object', type: 'string', sync: 'setObject', optional: true },
    { name: 'projection', type: 'MapProjection', sync: 'setProjection', optional: true },
    { name: 'label', type: 'string', sync: 'setLabel', optional: true },
    { name: 'format', type: 'Intl.NumberFormatOptions', sync: 'setFormat', optional: true },
  ],
  events: [],
  slots: [],
  // What an AI agent may do with it (the agent bridge, @uispace/core/agent).
  agent: {
    actions: {
      highlight: 'Light one flow by its index; -1 clears it.',
    },
  },
  mount: 'root',
  template: el('figure', { 'data-slot': 'flow-map', ref: 'root', ':data-shown': "state.shown ? '' : undefined" }, [
    el('div', { 'data-slot': 'flow-map-plot', tabindex: '0', role: 'application', 'aria-roledescription': 'map', ':aria-label': 'state.summary', '--ratio': 'state.ratio' }, [
      el('svg', { 'data-slot': 'flow-map-svg', ':viewBox': 'state.box', 'aria-hidden': 'true' }, [
        el('g', { 'data-slot': 'flow-map-land' }, [each('l', 'state.land', 'l.id', el('path', { ':d': 'l.d' }))]),
        each('a', 'state.arcs', 'a.id', el('g', { 'data-slot': 'flow-map-arc', ':data-index': 'a.index', '--w': 'a.width', '--speed': 'a.speed', '--delay': 'a.delay', ':data-lit': "a.lit ? '' : undefined", ':data-dim': "a.dim ? '' : undefined" }, [
          el('path', { 'data-slot': 'flow-map-hit', ':d': 'a.d' }),
          el('path', { 'data-slot': 'flow-map-line', ':d': 'a.d', pathLength: '100' }),
          el('path', { 'data-slot': 'flow-map-light', ':d': 'a.d', pathLength: '100' }),
        ])),
        each('p', 'state.places', 'p.id', el('g', { 'data-slot': 'flow-map-place', ':data-index': 'p.index', ':data-active': "p.active ? '' : undefined", ':data-dim': "p.dim ? '' : undefined" }, [
          el('circle', { 'data-slot': 'flow-map-ring', ':cx': 'p.x', ':cy': 'p.y', ':r': 'p.r' }),
          el('circle', { 'data-slot': 'flow-map-dot', ':cx': 'p.x', ':cy': 'p.y', ':r': 'p.r' }),
          el('text', { 'data-slot': 'flow-map-label', ':x': 'p.lx', ':y': 'p.y', ':text-anchor': 'p.anchor' }, [text('p.label')]),
        ])),
      ]),
      when('state.tip', el('div', { 'data-slot': 'flow-map-tip', ':data-below': "state.tip?.below ? '' : undefined", '--x': "state.tip?.x ?? '0%'", '--y': "state.tip?.y ?? '0%'", 'aria-hidden': 'true' }, [
        el('small', {}, [text("state.tip?.label ?? ''")]),
        el('b', {}, [text("state.tip?.value ?? ''")]),
        el('span', {}, [text("state.tip?.note ?? ''")]),
      ])),
    ]),
  ]),
  demo: { scene: { class: 'scene-map', before: "<div class=\"scene-chart-head\"><span><small>Weekly seats, thousands</small><b>Busiest routes</b></span><span class=\"scene-range\">Point at a city</span></div>" }, imports: ['worldAtlas', 'airports', 'flights', 'flightsLater', 'wholeNumber'], state: { flows: 'flights' }, props: { geo: 'worldAtlas', points: 'airports', flows: 'flows', label: "'Seats a week (k)'", format: 'wholeNumber' }, controls: [{ label: 'New data', set: ['flows', 'flows[0].value === flights[0].value ? flightsLater : flights'] }] },
})
