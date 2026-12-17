import { defineComponent, el, text, each, when } from '../spec.mjs'
import { icons } from '../_canvas-icons.mjs'

export default defineComponent({
  name: 'ClusterMap',
  slug: 'cluster-map',
  description: 'Thousands of points on a street map, gathered into counted bubbles that split apart as you zoom: click a bubble to zoom to where it splits, click a point for its card; points are coloured by value in three steps.',
  controller: { create: 'createClusterMap', from: '@uispace/maps/cluster-map', types: ['MapPoint', 'LngLat', 'MapInstance'] },
  props: [
    { name: 'points', type: 'MapPoint[]', sync: 'setPoints' },
    // [longitude, latitude]; leave it out to fit the points.
    { name: 'center', type: 'LngLat', sync: 'setCenter', optional: true },
    { name: 'zoom', type: 'number', sync: 'setZoom', optional: true },
    // Pixels within which points gather into a bubble (default 50).
    { name: 'radius', type: 'number', sync: 'setRadius', optional: true },
    // What the points are, for the count and labels (default Points).
    { name: 'label', type: 'string', sync: 'setLabel', optional: true },
    { name: 'format', type: 'Intl.NumberFormatOptions', sync: 'setFormat', optional: true },
    { name: 'mapStyle', type: 'string', sync: 'setMapStyle', optional: true },
  ],
  events: [
    { name: 'select', type: '{ id: string }', option: 'onSelect' },
    // After every camera move settles: where it looks now.
    { name: 'viewportChange', type: '{ center: LngLat; zoom: number; bearing: number }', option: 'onViewportChange' },
    // Once, with the MapLibre map: add your own sources and layers.
    { name: 'mapLoad', type: '{ map: MapInstance }', option: 'onMapLoad' },
  ],
  slots: [],
  // What an AI agent may do with it (the agent bridge, @uispace/core/agent).
  agent: {
    actions: {
      select: 'Open one place: pass its id.',
      zoomIn: 'Zoom in.',
      zoomOut: 'Zoom out.',
      fitAll: 'Fit every place in view.',
    },
  },
  mount: 'root',
  template: el('div', { 'data-slot': 'cluster-map', ref: 'root', role: 'group', ':aria-label': 'state.summary', ':data-ready': "state.ready ? '' : undefined" }, [
    el('div', { 'data-slot': 'cluster-map-canvas' }),
    el('div', { 'data-slot': 'cluster-map-legend' }, [
      el('p', {}, [el('b', {}, [text('state.count')]), el('small', {}, [text('state.label')])]),
      el('ol', {}, [each('l', 'state.legend', 'l.id', el('li', { ':data-step': 'l.id' }, [el('i', { 'aria-hidden': 'true' }), el('small', {}, [text('l.label')])]))]),
    ]),
    el('div', { 'data-slot': 'cluster-map-controls' }, [
      el('button', { type: 'button', 'aria-label': 'Zoom in', '@click': 'controller.zoomIn()' }, [icons.plus()]),
      el('button', { type: 'button', 'aria-label': 'Zoom out', '@click': 'controller.zoomOut()' }, [icons.minus()]),
      el('button', { type: 'button', 'aria-label': 'Show all', '@click': 'controller.fitAll()' }, [icons.fit()]),
    ]),
    when('state.card', el('div', { 'data-slot': 'cluster-map-card', role: 'group', ':aria-label': "state.card?.label ?? ''", '--x': "state.card?.x ?? '0px'", '--y': "state.card?.y ?? '0px'", ':data-below': "state.card?.below ? '' : undefined" }, [
      el('b', {}, [text("state.card?.label ?? ''")]),
      el('small', {}, [text("state.card?.where ?? ''")]),
      el('button', { type: 'button', 'data-slot': 'cluster-map-close', 'aria-label': 'Close', '@click': "controller.select('')" }, [icons.close()]),
    ])),
    when('state.attribution', el('small', { 'data-slot': 'cluster-map-attribution' }, [text('state.attribution')])),
  ]),
  demo: { scene: { class: 'scene-map scene-tiles' }, imports: ['quakes', 'magnitude'], props: { points: 'quakes', label: "'Earthquakes'", format: 'magnitude' }, events: { select: '`Opened ${e.id}`' } },
})
