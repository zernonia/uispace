import { defineComponent, el, text, each, when } from '../spec.mjs'
import { icons } from '../_canvas-icons.mjs'

export default defineComponent({
  name: 'RouteMap',
  slug: 'route-map',
  description: 'A trip on a street map with its alternatives: choose a route on the map or in the list, then play to send a vehicle along it while the part behind it fades and the time and distance left count down.',
  controller: { create: 'createRouteMap', from: '@uispace/maps/route-map', types: ['MapRoute', 'MapMarker', 'LngLat', 'MapInstance'] },
  props: [
    // Each route's [longitude, latitude] points; distance in metres and duration in seconds if known.
    { name: 'routes', type: 'MapRoute[]', sync: 'setRoutes' },
    // Pins along the way, the last one the destination.
    { name: 'stops', type: 'MapMarker[]', sync: 'setStops', optional: true },
    { name: 'selected', type: 'string', sync: 'setSelected', optional: true },
    { name: 'mapStyle', type: 'string', sync: 'setMapStyle', optional: true },
    // Seconds the vehicle takes for the whole trip (default 14).
    { name: 'playback', type: 'number', sync: 'setPlayback', optional: true },
  ],
  events: [
    { name: 'select', type: '{ id: string }', option: 'onSelect' },
    { name: 'arrive', type: '{ id: string }', option: 'onArrive' },
    // After every camera move settles: where it looks now.
    { name: 'viewportChange', type: '{ center: LngLat; zoom: number; bearing: number }', option: 'onViewportChange' },
    // Once, with the MapLibre map: add your own sources and layers.
    { name: 'mapLoad', type: '{ map: MapInstance }', option: 'onMapLoad' },
  ],
  slots: [],
  // What an AI agent may do with it (the agent bridge, @uispace/core/agent).
  agent: {
    actions: {
      select: 'Open one stop: pass its id.',
      play: 'Play the trip along the route.',
      pause: 'Pause the trip.',
      toggle: 'Play the trip, or pause it.',
      seek: 'Jump along the route: pass 0 (start) to 1 (end).',
      fit: 'Fit the whole route in view.',
    },
  },
  mount: 'root',
  template: el('div', { 'data-slot': 'route-map', ref: 'root', role: 'group', ':aria-label': 'state.summary', ':data-ready': "state.ready ? '' : undefined", ':data-playing': "state.playing ? '' : undefined" }, [
    el('div', { 'data-slot': 'route-map-canvas' }),
    el('div', { 'data-slot': 'route-map-panel' }, [
      el('div', { 'data-slot': 'route-map-trip' }, [
        el('button', { type: 'button', 'data-slot': 'route-map-play', ':aria-label': "state.playing ? 'Pause' : state.done ? 'Play again' : 'Play'", '@click': 'controller.toggle()' }, [
          when('state.playing', icons.pause()),
          when('!state.playing', icons.play()),
        ]),
        el('p', { 'aria-live': 'polite' }, [
          el('b', {}, [text('state.eta')]),
          el('small', {}, [text("state.done ? 'Arrived' : state.left + ' to go'")]),
        ]),
        el('div', { 'data-slot': 'route-map-progress', role: 'progressbar', 'aria-label': 'Trip', ':aria-valuenow': 'state.percent', '--p': 'state.progress' }, [el('i', {})]),
      ]),
      el('ul', { 'data-slot': 'route-map-routes', 'aria-label': 'Routes' }, [
        each('r', 'state.routes', 'r.id', el('li', {}, [
          el('button', { type: 'button', 'data-slot': 'route-map-route', ':aria-pressed': "r.selected ? 'true' : 'false'", '@click': 'controller.select(r.id)' }, [
            el('span', {}, [text('r.label')]),
            el('b', {}, [text('r.time')]),
            el('small', {}, [text("r.distance + (r.extra ? ' · ' + r.extra : '')")]),
          ]),
        ])),
      ]),
    ]),
    when('state.attribution', el('small', { 'data-slot': 'route-map-attribution' }, [text('state.attribution')])),
  ]),
  demo: { scene: { class: 'scene-map scene-tiles' }, imports: ['deliveryRoutes', 'deliveryStops'], props: { routes: 'deliveryRoutes', stops: 'deliveryStops' }, events: { select: '`Route ${e.id}`', arrive: "'Arrived'" } },
})
