import { defineComponent, el, text, each, when } from '../spec.mjs'
import { icons } from '../_canvas-icons.mjs'

export default defineComponent({
  name: 'HeatmapMap',
  slug: 'heatmap-map',
  description: 'Where points crowd together, as heat on a street map or a globe: far out they melt into density weighted by value; zoom in and the heat gives way to the points themselves, and a click opens a point’s card.',
  controller: { create: 'createHeatmapMap', from: '@uispace/core/heatmap-map', types: ['MapPoint', 'LngLat', 'MapInstance'] },
  props: [
    // Places: id, label, lng, lat and a value that weights their heat.
    { name: 'points', type: 'MapPoint[]', sync: 'setPoints' },
    { name: 'center', type: 'LngLat', sync: 'setCenter', optional: true },
    { name: 'zoom', type: 'number', sync: 'setZoom', optional: true },
    // Draw the map as a globe instead of flat.
    { name: 'globe', type: 'boolean', sync: 'setGlobe', optional: true },
    // Pixels each point spreads its heat over (default 18).
    { name: 'radius', type: 'number', sync: 'setRadius', optional: true },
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
      select: 'Open one point: pass its id.',
      zoomIn: 'Zoom in.',
      zoomOut: 'Zoom out.',
      showPoints: 'Zoom in to where single points show, around the densest spot.',
      fitAll: 'Fit every point in view.',
    },
  },
  mount: 'root',
  template: el('div', { 'data-slot': 'heatmap-map', ref: 'root', role: 'group', ':aria-label': 'state.summary', ':data-ready': "state.ready ? '' : undefined", ':data-globe': "state.globe ? '' : undefined" }, [
    el('div', { 'data-slot': 'heatmap-map-canvas' }),
    el('div', { 'data-slot': 'heatmap-map-legend' }, [
      el('p', {}, [el('b', {}, [text('state.count')]), el('small', {}, [text('state.label')])]),
      el('div', { 'data-slot': 'heatmap-map-scale', 'aria-hidden': 'true' }, [each('s', 'state.steps', 's.id', el('i', { ':data-step': 's.id' }))]),
      el('p', { 'data-slot': 'heatmap-map-ends' }, [el('small', {}, [text('state.low')]), el('small', {}, [text('state.mode')]), el('small', {}, [text('state.high')])]),
    ]),
    el('div', { 'data-slot': 'heatmap-map-controls' }, [
      el('button', { type: 'button', 'aria-label': 'Zoom in', '@click': 'controller.zoomIn()' }, [icons.plus()]),
      el('button', { type: 'button', 'aria-label': 'Zoom out', '@click': 'controller.zoomOut()' }, [icons.minus()]),
      el('button', { type: 'button', 'aria-label': 'Show all', '@click': 'controller.fitAll()' }, [icons.fit()]),
    ]),
    when('state.card', el('div', { 'data-slot': 'heatmap-map-card', role: 'group', ':aria-label': "state.card?.label ?? ''", '--x': "state.card?.x ?? '0px'", '--y': "state.card?.y ?? '0px'", ':data-below': "state.card?.below ? '' : undefined" }, [
      el('b', {}, [text("state.card?.label ?? ''")]),
      el('small', {}, [text("state.card?.where ?? ''")]),
      el('button', { type: 'button', 'data-slot': 'heatmap-map-close', 'aria-label': 'Close', '@click': "controller.select('')" }, [icons.close()]),
    ])),
    when('state.attribution', el('small', { 'data-slot': 'heatmap-map-attribution' }, [text('state.attribution')])),
  ]),
  demo: { scene: { class: 'scene-map scene-tiles' }, imports: ['quakes', 'magnitude'], props: { points: 'quakes', label: "'Earthquakes'", format: 'magnitude', globe: 'true' }, events: { select: '`Opened ${e.id}`' } },
})
