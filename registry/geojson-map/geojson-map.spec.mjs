import { defineComponent, el, text, each, when } from '../spec.mjs'
import { icons } from '../_canvas-icons.mjs'

export default defineComponent({
  name: 'GeojsonMap',
  slug: 'geojson-map',
  description: 'Your own shapes on a street map: areas, lines and points from GeoJSON, coloured by kind, with a legend that shows or hides each kind. Pointing at a shape names it; clicking one fits the map to it and opens its card.',
  controller: { create: 'createGeojsonMap', from: '@uispace/core/geojson-map', types: ['MapFeatureCollection', 'MapKind', 'LngLat', 'MapInstance'] },
  props: [
    // A GeoJSON FeatureCollection; each feature's properties may carry id, name, kind and detail.
    { name: 'data', type: 'MapFeatureCollection', sync: 'setData' },
    // Labels and colours for the kinds (by default each kind gets the next chart colour).
    { name: 'kinds', type: 'MapKind[]', sync: 'setKinds', optional: true },
    // [longitude, latitude]; leave it out to fit the shapes.
    { name: 'center', type: 'LngLat', sync: 'setCenter', optional: true },
    { name: 'zoom', type: 'number', sync: 'setZoom', optional: true },
    // The id of the shape whose card is open.
    { name: 'selected', type: 'string', sync: 'setSelected', optional: true },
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
      select: 'Open one feature: pass its id.',
      toggle: 'Hide or show one kind of feature: pass the kind as in the legend.',
      zoomIn: 'Zoom in.',
      zoomOut: 'Zoom out.',
      fitAll: 'Fit every feature in view.',
    },
  },
  mount: 'root',
  template: el('div', { 'data-slot': 'geojson-map', ref: 'root', role: 'group', ':aria-label': 'state.summary', ':data-ready': "state.ready ? '' : undefined" }, [
    el('div', { 'data-slot': 'geojson-map-canvas' }),
    el('div', { 'data-slot': 'geojson-map-legend', role: 'group', 'aria-label': 'Show or hide' }, [
      each('k', 'state.legend', 'k.id', el('button', { type: 'button', ':aria-pressed': "k.shown ? 'true' : 'false'", '--c': 'k.color', '@click': 'controller.toggle(k.id)' }, [
        el('i', { 'aria-hidden': 'true' }),
        el('span', { 'aria-hidden': 'true' }, [text('k.label')]),
        el('small', { 'aria-hidden': 'true' }, [text('k.count')]),
        el('span', { 'data-slot': 'sr-only' }, [text('k.name')]),
      ])),
    ]),
    el('div', { 'data-slot': 'geojson-map-controls' }, [
      el('button', { type: 'button', 'aria-label': 'Zoom in', '@click': 'controller.zoomIn()' }, [icons.plus()]),
      el('button', { type: 'button', 'aria-label': 'Zoom out', '@click': 'controller.zoomOut()' }, [icons.minus()]),
      el('button', { type: 'button', 'aria-label': 'Show all', '@click': 'controller.fitAll()' }, [icons.fit()]),
    ]),
    when('state.tip', el('div', { 'data-slot': 'geojson-map-tip', 'aria-hidden': 'true', '--x': "state.tip?.x ?? '0px'", '--y': "state.tip?.y ?? '0px'" }, [
      el('b', {}, [text("state.tip?.label ?? ''")]), el('small', {}, [text("state.tip?.kind ?? ''")]),
    ])),
    when('state.card', el('div', { 'data-slot': 'geojson-map-card', role: 'group', ':aria-label': "state.card?.label ?? ''", '--x': "state.card?.x ?? '0px'", '--y': "state.card?.y ?? '0px'", ':data-below': "state.card?.below ? '' : undefined" }, [
      el('small', {}, [text("state.card?.kind ?? ''")]),
      el('b', {}, [text("state.card?.label ?? ''")]),
      when('state.card?.detail', el('p', {}, [text("state.card?.detail ?? ''")])),
      el('button', { type: 'button', 'data-slot': 'geojson-map-close', 'aria-label': 'Close', '@click': "controller.select('')" }, [icons.close()]),
    ])),
    when('state.attribution', el('small', { 'data-slot': 'geojson-map-attribution' }, [text('state.attribution')])),
  ]),
  demo: { scene: { class: 'scene-map scene-tiles' }, imports: ['deliveryZones', 'zoneKinds'], props: { data: 'deliveryZones', kinds: 'zoneKinds' }, events: { select: '`Opened ${e.id}`' } },
})
