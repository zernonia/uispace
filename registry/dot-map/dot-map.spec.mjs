import { defineComponent, el, text, each, when } from '../spec.mjs'

export default defineComponent({
  name: 'DotMap',
  slug: 'dot-map',
  description: 'The land as a grid of dots with places glowing on it, each sized by its value and breathing: pointing at one shows its value, the busiest are listed beside the map, and a place that grows flashes.',
  controller: { create: 'createDotMap', from: '@uispace/maps/dot-map', types: ['MapPoint', 'GeoInput', 'MapProjection'] },
  props: [
    // TopoJSON (world-atlas works as is) or a GeoJSON FeatureCollection, drawn as dots.
    { name: 'geo', type: 'GeoInput', sync: 'setGeo' },
    { name: 'points', type: 'MapPoint[]', sync: 'setPoints', optional: true },
    { name: 'object', type: 'string', sync: 'setObject', optional: true },
    { name: 'projection', type: 'MapProjection', sync: 'setProjection', optional: true },
    // Distance between dots, in a 960-wide map (default 9).
    { name: 'spacing', type: 'number', sync: 'setSpacing', optional: true },
    // How many places the list beside the map shows (default 5; 0 hides it).
    { name: 'top', type: 'number', sync: 'setTop', optional: true },
    { name: 'label', type: 'string', sync: 'setLabel', optional: true },
    { name: 'format', type: 'Intl.NumberFormatOptions', sync: 'setFormat', optional: true },
  ],
  events: [],
  slots: [],
  // What an AI agent may do with it (the agent bridge, @uispace/core/agent).
  agent: {
    actions: {
      highlight: 'Show one place’s value by its index; -1 clears it.',
    },
  },
  mount: 'root',
  template: el('figure', { 'data-slot': 'dot-map', ref: 'root', ':data-shown': "state.shown ? '' : undefined" }, [
    el('div', { 'data-slot': 'dot-map-plot', tabindex: '0', role: 'application', 'aria-roledescription': 'map', ':aria-label': 'state.summary', '--ratio': 'state.ratio' }, [
      el('svg', { 'data-slot': 'dot-map-svg', ':viewBox': 'state.box', 'aria-hidden': 'true' }, [
        el('path', { 'data-slot': 'dot-map-dots', ':d': 'state.dots' }),
        each('p', 'state.places', 'p.key', el('g', { 'data-slot': 'dot-map-place', ':data-index': 'p.index', '--delay': 'p.delay', ':data-active': "p.active ? '' : undefined", ':data-flash': "p.flash ? '' : undefined" }, [
          el('circle', { 'data-slot': 'dot-map-hit', ':cx': 'p.x', ':cy': 'p.y', r: '12' }),
          el('circle', { 'data-slot': 'dot-map-ring', ':cx': 'p.x', ':cy': 'p.y', ':r': 'p.r' }),
          el('circle', { 'data-slot': 'dot-map-dot', ':cx': 'p.x', ':cy': 'p.y', ':r': 'p.r' }),
        ])),
      ]),
      when('state.tip', el('div', { 'data-slot': 'dot-map-tip', ':data-below': "state.tip?.below ? '' : undefined", '--x': "state.tip?.x ?? '0%'", '--y': "state.tip?.y ?? '0%'", 'aria-hidden': 'true' }, [
        el('small', {}, [text("state.tip?.label ?? ''")]),
        el('b', {}, [text("state.tip?.value ?? ''")]),
      ])),
    ]),
    when('state.ranked.length', el('figcaption', { 'data-slot': 'dot-map-side' }, [
      el('p', {}, [el('small', {}, [text('state.label')]), el('b', {}, [text('state.total')])]),
      el('ol', {}, [
        each('r', 'state.ranked', 'r.id', el('li', { '--share': 'r.share', ':data-active': "r.active ? '' : undefined" }, [
          el('span', {}, [text('r.label')]),
          el('b', {}, [text('r.value')]),
        ])),
      ]),
    ])),
  ]),
  demo: { scene: { class: 'scene-map scene-map-wide' }, imports: ['worldLand', 'liveVisitors', 'visit', 'wholeNumber'], state: { points: 'liveVisitors' }, props: { geo: 'worldLand', points: 'points', label: "'Visitors right now'", format: 'wholeNumber' }, controls: [{ label: 'New visitor', set: ['points', 'visit(points)'] }] },
})
