// The Map functions page: what @uispace/maps' own maps are built from. Same rules as
// core-functions.mjs; `file` prints a file of apps/playground/src/own, which the page also runs.
const KIT = '@uispace/maps/map-kit'
const TILE = '@uispace/maps/tile-kit'
export default [
  { id: 'own', title: 'A map in 30 lines', icon: 'sun', text: 'The map above is this file: country shapes from `world-atlas`, the night as a circle on the globe, and the sun where it is overhead. Colour `.land`, `.night` and `.sun` in your CSS.', file: 'day-night', items: [] },
  { id: 'draw', title: 'Draw a map', icon: 'globe', text: 'Shapes in, SVG paths out. These need no tiles, no key and no network, and they work on a server. Any TopoJSON or GeoJSON will do; `world-atlas` has the world.', items: [
    { name: 'features', from: KIT, sig: '(geo: TopoJSON | GeoJSON, object?: string) => Feature[]', text: 'The shapes in a file, whichever of the two formats it is. A TopoJSON file can hold several sets: name one, or you get `countries` if it is there and the first if it isn’t.', code: `import { features } from '${KIT}'

const park = { type: 'Feature' as const, properties: { name: 'Park' }, geometry: { type: 'Point' as const, coordinates: [103.8, 1.3] } }
features({ type: 'FeatureCollection', features: [park] }).length // → 1
features(null) // → []` },
    { name: 'fitWorld', from: KIT, sig: '(shapes: Feature[], projection: MapProjection | undefined, width: number) => { projection, path, height }', text: 'Fits shapes to a width. `path` turns a shape into the `d` of an SVG path, `projection` turns a longitude and latitude into x and y, and `height` is what the map needs.', code: `import { features, fitWorld } from '${KIT}'

const box = { type: 'Feature' as const, properties: {}, geometry: { type: 'Polygon' as const, coordinates: [[[0, 0], [0, 10], [10, 10], [10, 0], [0, 0]]] } }
const map = fitWorld(features(box), 'equirectangular', 200)
map.height // → 201
Math.round(map.projection([5, 5])![0]) // → 100
map.path(box)!.startsWith('M') // → true` },
    { name: 'projection', from: KIT, sig: "(name?: 'equal-earth' | 'natural-earth' | 'mercator' | 'equirectangular') => GeoProjection", text: 'The d3-geo projection behind a name. Equal Earth is the default: it shows countries at their true relative size.', code: `import { projection } from '${KIT}'

const mercator = projection('mercator').scale(100).translate([0, 0])
mercator([0, 0])!.map(Math.round) // → [0, 0]` },
    { name: 'featureId, featureName', from: KIT, sig: '(shape: Feature) => string', text: 'What a shape is called. Files disagree on where they put it, so these look in each place. The id falls back to the name, and the name to the id.', code: `import { featureId, featureName } from '${KIT}'

const japan = { type: 'Feature' as const, id: '392', properties: { name: 'Japan' }, geometry: { type: 'Point' as const, coordinates: [138, 36] } }
featureId(japan) // → '392'
featureName(japan) // → 'Japan'` },
    { name: 'notAntarctica', from: KIT, sig: '(shape: Feature) => boolean', text: 'For `filter`. Antarctica takes up a fifth of a world map and rarely has data.', code: `import { features, notAntarctica } from '${KIT}'

const land = (name: string) => ({ type: 'Feature' as const, properties: { name }, geometry: { type: 'Point' as const, coordinates: [0, 0] } })
features({ type: 'FeatureCollection', features: [land('Peru'), land('Antarctica')] }).filter(notAntarctica).length // → 1` },
  ] },
  { id: 'tiles', title: 'Streets and tiles', icon: 'layers', text: 'For maps you can zoom into. They run on MapLibre, so add `maplibre-gl` and its stylesheet to your project. The free CARTO basemaps need no key.', items: [
    { name: 'openMap', from: TILE, dom: true, sig: '(box: HTMLElement, { center?, zoom?, mapStyle?, onStyle?, onMove? }) => { map, setStyle, fit, destroy }', text: 'A MapLibre map that follows light and dark, resizes with its box, and leaves the wheel to the page until someone clicks the map. Add your sources and layers in `onStyle`: it runs again after each change of theme, which would otherwise wipe them. `map` is the MapLibre map itself.', code: `import { openMap, setLayer, setSource, themeColor } from '${TILE}'
import 'maplibre-gl/dist/maplibre-gl.css'

const box = document.querySelector<HTMLElement>('.map')!
const route = { type: 'Feature' as const, properties: {}, geometry: { type: 'LineString' as const, coordinates: [[101.69, 3.14], [103.85, 1.29]] } }

const { fit, destroy } = openMap(box, {
  center: [102.8, 2.2],
  zoom: 6,
  onStyle(map) {
    setSource(map, 'route', route)
    setLayer(map, { id: 'route', type: 'line', source: 'route', paint: { 'line-width': 4, 'line-color': themeColor(box, '--ui-primary', 'blue') } })
  },
})
fit([[101.69, 3.14], [103.85, 1.29]], { padding: 40 })` },
    { name: 'setSource, setLayer', from: TILE, dom: true, sig: '(map, id, data, extra?) => void, (map, layer, before?) => void', text: 'Add it, or update it if it is already there, so the same code serves the first draw and every change. MapLibre’s own `addSource` and `addLayer` throw the second time. `before` names the layer to go under.', code: `import type { MapInstance } from '${TILE}'
import { setLayer, setSource } from '${TILE}'

export function showStops(map: MapInstance, stops: [number, number][]) {
  setSource(map, 'stops', {
    type: 'FeatureCollection',
    features: stops.map((coordinates) => ({ type: 'Feature', properties: {}, geometry: { type: 'Point', coordinates } })),
  })
  setLayer(map, { id: 'stops', type: 'circle', source: 'stops', paint: { 'circle-radius': 6 } })
}` },
    { name: 'reportMap, viewportOf', from: TILE, dom: true, sig: '(map, events: () => { onViewportChange?, onMapLoad? }) => void, (map) => { center, zoom, bearing }', text: 'Where the camera is, rounded, and the two events that every tile map here sends: once when the map is ready, then each time a move settles. `events` is a function, so handlers can change.', code: `import { openMap, reportMap, viewportOf } from '${TILE}'

const { map } = openMap(document.querySelector<HTMLElement>('.map')!, { center: [2.35, 48.86], zoom: 11 })
reportMap(map, () => ({
  onMapLoad: () => console.log('ready', viewportOf(map).center),
  onViewportChange: ({ center, zoom }) => history.replaceState(null, '', \`#\${zoom}/\${center.join('/')}\`),
}))` },
    { name: 'atCenter, atZoom', from: TILE, dom: true, sig: '(map, center: [lng, lat]) => boolean, (map, zoom: number) => boolean', text: 'Whether the camera is already there. Check before moving a map whose position you also store, or each move starts another.', code: `import type { LngLat, MapInstance } from '${TILE}'
import { atCenter, atZoom } from '${TILE}'

export function follow(map: MapInstance, center: LngLat, zoom: number) {
  if (!atCenter(map, center) || !atZoom(map, zoom)) map.easeTo({ center, zoom })
}` },
    { name: 'BASEMAPS, ATTRIBUTION', from: TILE, sig: '{ light: string; dark: string }, string', text: 'The two basemap addresses, and the credit that must stay visible on a map that uses them. `openMap` doesn’t draw the credit, so put it on your map.', code: `import { ATTRIBUTION, BASEMAPS } from '${TILE}'

ATTRIBUTION // → '© OpenStreetMap contributors © CARTO'
Object.keys(BASEMAPS) // → ['light', 'dark']` },
    { name: 'maplibre', from: '@uispace/maps/maplibre', dom: true, sig: '() => typeof maplibregl', text: 'The MapLibre module, for its markers and popups. Importing it this way also works where a server loads it, which a named import from `maplibre-gl` doesn’t always.', code: `import { maplibre } from '@uispace/maps/maplibre'
import { openMap } from '${TILE}'

const { map } = openMap(document.querySelector<HTMLElement>('.map')!, { center: [139.76, 35.68], zoom: 12 })
new (maplibre().Marker)().setLngLat([139.76, 35.68]).addTo(map)` },
  ] },
  { id: 'theme', title: 'Theme and size', icon: 'palette', text: 'A canvas and MapLibre can’t read CSS variables, and nothing tells them when the page turns dark. These do.', items: [
    { name: 'resolveColor', from: KIT, dom: true, sig: '(el: Element | null, color: string) => string', text: 'Any CSS colour as `rgb()`, as `el` would show it: variables, `oklch` and `color-mix` included.', code: `import { resolveColor } from '${KIT}'

const canvas = document.querySelector('canvas')!
const pen = canvas.getContext('2d')!
pen.fillStyle = resolveColor(canvas, 'color-mix(in oklab, var(--ui-primary) 20%, transparent)')
pen.fillRect(0, 0, canvas.width, canvas.height)` },
    { name: 'themeColor', from: TILE, dom: true, sig: '(el: Element, variable: string, fallback: string) => string', text: 'The same for one variable, with a colour to use if it isn’t set.', code: `import { themeColor } from '${TILE}'

const box = document.querySelector('.map')!
themeColor(box, '--us-chart-2', 'teal')` },
    { name: 'pageScheme, watchTheme', from: KIT, sig: "() => 'light' | 'dark', (run: () => void) => cleanup", text: 'Whether the page is light or dark, and a call each time that or the theme changes. It reads `data-theme`, a `dark` or `light` class on `<html>`, then the system setting. On a server it says light.', code: `import { pageScheme, watchTheme } from '${KIT}'

pageScheme() // → 'light'
const stop = watchTheme(() => console.log('now', pageScheme()))
stop()` },
    { name: 'watchSize', from: KIT, dom: true, sig: '(el: HTMLElement, run: (width: number, height: number) => void) => cleanup', text: 'The size of an element, now and after every change.', code: `import { watchSize } from '${KIT}'

const canvas = document.querySelector('canvas')!
const stop = watchSize(canvas.parentElement!, (width, height) => {
  canvas.width = width * devicePixelRatio
  canvas.height = height * devicePixelRatio
})` },
    { name: 'keep', from: '@uispace/maps/blocks/map-memo', sig: '() => (keys: unknown[], make: () => T) => T', text: 'Holds on to a list until what it was made from changes. A map redraws when it is given a new array, so a `map` or `filter` on every render would redraw it every time.', code: `import { keep } from '@uispace/maps/blocks/map-memo'

const points = keep<string[]>()
const cities = ['Oslo', 'Lima']
const first = points([cities], () => cities.map((c) => c.toUpperCase()))
const again = points([cities], () => cities.map((c) => c.toUpperCase()))
first === again // → true` },
  ] },
]
