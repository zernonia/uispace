import { defineComponent, el, text, when } from '../spec.mjs'
import { icons } from '../_canvas-icons.mjs'

export default defineComponent({
  name: 'TileMap',
  slug: 'tile-map',
  description: 'A real street map you can drag, pinch and turn (MapLibre on CARTO basemaps, light or dark with the page) with markers on it: choosing one flies to it and opens its card, and the buttons zoom, point north again and fit every marker in view.',
  controller: { create: 'createTileMap', from: '@uispace/maps/tile-map', types: ['MapMarker', 'LngLat', 'MapInstance'] },
  props: [
    { name: 'markers', type: 'MapMarker[]', sync: 'setMarkers', optional: true },
    // [longitude, latitude]; leave it out to fit the markers.
    { name: 'center', type: 'LngLat', sync: 'setCenter', optional: true },
    { name: 'zoom', type: 'number', sync: 'setZoom', optional: true },
    // The id of the marker whose card is open.
    { name: 'selected', type: 'string', sync: 'setSelected', optional: true },
    // A MapLibre style URL; leave it out for CARTO's Positron or Dark Matter, following the page.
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
      north: 'Point the map north again.',
      fitAll: 'Fit every place in view.',
    },
  },
  mount: 'root',
  template: el('div', { 'data-slot': 'tile-map', ref: 'root', role: 'group', ':aria-label': 'state.summary', ':data-ready': "state.ready ? '' : undefined" }, [
    el('div', { 'data-slot': 'tile-map-canvas' }),
    el('div', { 'data-slot': 'tile-map-controls' }, [
      el('button', { type: 'button', 'aria-label': 'Zoom in', ':disabled': 'state.zoomedIn', '@click': 'controller.zoomIn()' }, [icons.plus()]),
      el('button', { type: 'button', 'aria-label': 'Zoom out', ':disabled': 'state.zoomedOut', '@click': 'controller.zoomOut()' }, [icons.minus()]),
      el('button', { type: 'button', 'data-slot': 'tile-map-compass', 'aria-label': 'Point north', '--bearing': 'state.bearing', ':data-rotated': "state.rotated ? '' : undefined", '@click': 'controller.north()' }, [icons.compass()]),
      el('button', { type: 'button', 'aria-label': 'Show all places', '@click': 'controller.fitAll()' }, [icons.fit()]),
    ]),
    when('state.card', el('div', { 'data-slot': 'tile-map-card', role: 'group', ':aria-label': "state.card?.label ?? ''", '--x': "state.card?.x ?? '0px'", '--y': "state.card?.y ?? '0px'", ':data-below': "state.card?.below ? '' : undefined" }, [
      el('b', {}, [text("state.card?.label ?? ''")]),
      when('state.card?.detail', el('small', {}, [text("state.card?.detail ?? ''")])),
      el('button', { type: 'button', 'data-slot': 'tile-map-close', 'aria-label': 'Close', '@click': "controller.select('')" }, [icons.close()]),
    ])),
    when('state.attribution', el('small', { 'data-slot': 'tile-map-attribution' }, [text('state.attribution')])),
  ]),
  demo: { scene: { class: 'scene-map scene-tiles' }, imports: ['cafes'], props: { markers: 'cafes', selected: "'ritual'", zoom: '12.4' }, events: { select: '`Opened ${e.id}`' } },
})
