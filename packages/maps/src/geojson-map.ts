// GeoJSON map: your own shapes on a street map. Areas, lines and points from a GeoJSON
// FeatureCollection are drawn in a colour per kind, with a legend whose entries show or hide
// each kind. Pointing at a shape names it; clicking one fits the map to it and opens its card.
import type { Map as MapLibre, MapMouseEvent } from 'maplibre-gl'
import { store } from '@uispace/core/store'
import { reducedMotion } from '@uispace/core/chart-kit'
import { setSource, setLayer, themeColor, ATTRIBUTION, reportMap, atCenter, atZoom, type LngLat, type Viewport, type MapInstance } from './tile-kit'
import { tryOpenMap } from './tile-safe'

export type { LngLat, Viewport, MapInstance } from './tile-kit'
/** A GeoJSON FeatureCollection. Each feature's properties may carry `id`, `name`, `kind` and `detail`. */
export type MapFeatureCollection = GeoJSON.FeatureCollection
/** A kind of feature, for its colour and its legend entry. */
export interface MapKind { id: string; label: string; color?: string }

type Options = {
  data: MapFeatureCollection
  kinds?: MapKind[]
  center?: LngLat
  zoom?: number
  selected?: string
  mapStyle?: string
  onSelect?: (e: { id: string }) => void
  onViewportChange?: (e: Viewport) => void
  onMapLoad?: (e: { map: MapInstance }) => void
}

type Shape = { uid: string; name: string; kind: string; detail: string; geometry: GeoJSON.Geometry; type: 'area' | 'line' | 'point' }

const LAYERS = ['us-geo-fill', 'us-geo-outline', 'us-geo-line', 'us-geo-point']
const AREA = ['in', ['geometry-type'], ['literal', ['Polygon', 'MultiPolygon']]]
const LINE = ['in', ['geometry-type'], ['literal', ['LineString', 'MultiLineString']]]
const POINT = ['in', ['geometry-type'], ['literal', ['Point', 'MultiPoint']]]

/** Every [lng, lat] in a geometry. */
function coordsOf(g: GeoJSON.Geometry): LngLat[] {
  switch (g.type) {
    case 'Point': return [g.coordinates as LngLat]
    case 'MultiPoint':
    case 'LineString': return g.coordinates as LngLat[]
    case 'MultiLineString':
    case 'Polygon': return g.coordinates.flat() as LngLat[]
    case 'MultiPolygon': return g.coordinates.flat(2) as LngLat[]
    case 'GeometryCollection': return g.geometries.flatMap(coordsOf)
  }
}
const typeOf = (g: GeoJSON.Geometry): Shape['type'] => (/Polygon/.test(g.type) ? 'area' : /Line/.test(g.type) ? 'line' : 'point')
const middle = (pts: LngLat[]): LngLat => {
  let [w, s, e, n] = [Infinity, Infinity, -Infinity, -Infinity]
  for (const [x, y] of pts) { w = Math.min(w, x); e = Math.max(e, x); s = Math.min(s, y); n = Math.max(n, y) }
  return [(w + e) / 2, (s + n) / 2]
}

export function createGeojsonMap(options: Options) {
  let opts = options
  let shapes: Shape[] = []
  let kinds: MapKind[] = []
  let hidden = new Set<string>()
  let selected = options.selected ?? ''
  let hover = -1
  let tip: { x: string; y: string; label: string; kind: string } | null = null
  let card: { x: string; y: string; below: boolean } | null = null
  let ready = false
  let view: ReturnType<typeof tryOpenMap> = null
  let unkey = () => {}

  const read = (data: MapFeatureCollection | undefined) => {
    shapes = (data?.features ?? []).filter((f) => f.geometry).map((f, i) => {
      const p = (f.properties ?? {}) as Record<string, unknown>
      return { uid: String(p.id ?? f.id ?? i), name: String(p.name ?? p.label ?? `Feature ${i + 1}`), kind: String(p.kind ?? 'default'), detail: String(p.detail ?? ''), geometry: f.geometry, type: typeOf(f.geometry) }
    })
    const given = opts.kinds ?? []
    const seen = [...new Set(shapes.map((s) => s.kind))]
    kinds = [...given.filter((k) => seen.includes(k.id)), ...seen.filter((k) => !given.some((g) => g.id === k)).map((k) => ({ id: k, label: k === 'default' ? 'Shapes' : k }))]
  }
  read(options.data)

  const colorOf = (k: MapKind, i: number) => k.color ?? `var(--us-chart-${(i % 6) + 1})`
  const build = () => {
    const sel = shapes.find((s) => s.uid === selected)
    const kindLabel = (id: string) => kinds.find((k) => k.id === id)?.label ?? id
    return {
      ready,
      legend: kinds.map((k, i) => {
        const n = shapes.filter((s) => s.kind === k.id).length
        return { id: k.id, label: k.label, count: String(n), color: colorOf(k, i), shown: !hidden.has(k.id), name: `${k.label}, ${n} ${n === 1 ? 'shape' : 'shapes'}` }
      }),
      tip: tip && (!sel || tip.label !== sel.name) ? tip : null,
      card: sel && card ? { label: sel.name, kind: kindLabel(sel.kind), detail: sel.detail, x: card.x, y: card.y, below: card.below } : null,
      attribution: opts.mapStyle ? '' : ATTRIBUTION,
      summary: `Map with ${shapes.length} shapes: ${kinds.map((k) => `${shapes.filter((s) => s.kind === k.id).length} ${k.label.toLowerCase()}`).join(', ')}`,
    }
  }
  const s = store(build())
  const refresh = () => s.set(build())

  const data = (): GeoJSON.FeatureCollection => ({
    type: 'FeatureCollection',
    features: shapes.map((sh, i) => ({ type: 'Feature', id: i, properties: { uid: sh.uid, name: sh.name, kind: sh.kind }, geometry: sh.geometry })),
  })
  const shown = () => ['in', ['get', 'kind'], ['literal', kinds.filter((k) => !hidden.has(k.id)).map((k) => k.id)]]
  const paint = (map: MapLibre) => {
    const host = map.getContainer()
    const match: unknown[] = ['match', ['get', 'kind']]
    kinds.forEach((k, i) => match.push(k.id, themeColor(host, '--x', colorOf(k, i))))
    match.push(themeColor(host, '--us-map-tint', '#3b82f6'))
    const casing = themeColor(host, '--us-map-casing', '#ffffff')
    const on = ['boolean', ['feature-state', 'hover'], false]
    const picked = ['boolean', ['feature-state', 'selected'], false]
    setSource(map, 'us-geo', data())
    setLayer(map, { id: 'us-geo-fill', type: 'fill', source: 'us-geo', filter: ['all', AREA, shown()], paint: { 'fill-color': match, 'fill-opacity': ['case', picked, 0.42, on, 0.34, 0.2] } })
    setLayer(map, { id: 'us-geo-outline', type: 'line', source: 'us-geo', filter: ['all', AREA, shown()], paint: { 'line-color': match, 'line-width': ['case', picked, 3, on, 2.5, 1.5] } })
    setLayer(map, { id: 'us-geo-line', type: 'line', source: 'us-geo', filter: ['all', LINE, shown()], layout: { 'line-cap': 'round', 'line-join': 'round' }, paint: { 'line-color': match, 'line-width': ['case', picked, 6, on, 5, 4] } })
    setLayer(map, { id: 'us-geo-point', type: 'circle', source: 'us-geo', filter: ['all', POINT, shown()], paint: { 'circle-color': match, 'circle-radius': ['case', picked, 9, on, 8, 6], 'circle-stroke-color': casing, 'circle-stroke-width': 2 } })
    for (const id of LAYERS) map.setFilter(id, ['all', id === 'us-geo-point' ? POINT : id === 'us-geo-line' ? LINE : AREA, shown()] as never)
    states(map)
  }
  const states = (map: MapLibre) => {
    if (!map.getSource('us-geo')) return
    shapes.forEach((sh, i) => map.setFeatureState({ source: 'us-geo', id: i }, { hover: i === hover, selected: sh.uid === selected }))
  }
  const place = (map: MapLibre) => {
    const sel = shapes.find((x) => x.uid === selected)
    if (sel) {
      const p = map.project(middle(coordsOf(sel.geometry)))
      const c = map.getContainer()
      card = { x: `${p.x}px`, y: `${p.y}px`, below: p.y < 140 }
      if (p.x < -40 || p.y < -40 || p.x > c.clientWidth + 40 || p.y > c.clientHeight + 40) card = null
    } else card = null
    refresh()
  }
  const fitTo = (list: Shape[], animate: boolean) => {
    const pts = list.flatMap((x) => coordsOf(x.geometry))
    if (pts.length === 1) view?.map.easeTo({ center: pts[0], zoom: Math.max(view.map.getZoom(), 14), duration: animate ? 700 : 0 })
    else view?.fit(pts, { animate, padding: 70, maxZoom: 16 })
  }

  const api = {
    ...s,
    mount(el?: HTMLElement) {
      const box = el?.querySelector('[data-slot="geojson-map-canvas"]') as HTMLElement | null
      if (!box) return
      view = tryOpenMap(box, { center: opts.center, zoom: opts.zoom ?? 11, mapStyle: opts.mapStyle, onStyle: paint, onMove: place })
      if (!view) return
      const map = view.map
      reportMap(map, () => opts)
      map.once('idle', () => { ready = true; refresh() })
      map.once('load', () => {
        if (!opts.center && shapes.length) fitTo(shapes, false)
        const sel = shapes.find((x) => x.uid === selected)
        if (sel) fitTo([sel], false)
        place(map)
      })
      const layers = LAYERS.filter((l) => l !== 'us-geo-outline')
      const move = (e: MapMouseEvent & { features?: { id?: string | number }[] }) => {
        const i = Number(e.features?.[0]?.id ?? -1)
        const sh = shapes[i]
        map.getCanvas().style.cursor = sh ? 'pointer' : ''
        if (i !== hover) { hover = i; states(map) }
        tip = sh ? { x: `${e.point.x}px`, y: `${e.point.y}px`, label: sh.name, kind: kinds.find((k) => k.id === sh.kind)?.label ?? sh.kind } : null
        refresh()
      }
      const leave = () => {
        hover = -1
        tip = null
        map.getCanvas().style.cursor = ''
        states(map)
        refresh()
      }
      for (const l of layers) {
        map.on('mousemove', l, move as never)
        map.on('mouseleave', l, leave)
      }
      map.on('click', (e) => {
        const f = map.queryRenderedFeatures(e.point, { layers: layers.filter((l) => map.getLayer(l)) })[0]
        const sh = f ? shapes[Number(f.id)] : undefined
        api.select(sh?.uid ?? '')
      })
      const key = (e: KeyboardEvent) => {
        if (e.key === 'Escape' && selected) {
          api.select('')
          e.preventDefault()
        }
      }
      el?.addEventListener('keydown', key)
      unkey = () => el?.removeEventListener('keydown', key)
    },
    /** Opens the card of the shape with this id and fits the map to it ('' closes the card). */
    select(id: string) {
      const sh = shapes.find((x) => x.uid === id)
      selected = sh ? id : ''
      if (view) {
        states(view.map)
        if (sh) fitTo([sh], !reducedMotion())
        place(view.map)
      } else refresh()
      if (selected) opts.onSelect?.({ id: selected })
    },
    /** Shows or hides one kind of shape. */
    toggle(kind: string) {
      if (hidden.has(kind)) hidden.delete(kind)
      else hidden.add(kind)
      const sel = shapes.find((x) => x.uid === selected)
      if (sel && hidden.has(sel.kind)) selected = ''
      if (view?.map.isStyleLoaded()) paint(view.map)
      if (view) place(view.map)
      else refresh()
    },
    zoomIn() { view?.map.zoomIn({ duration: reducedMotion() ? 0 : 300 }) },
    zoomOut() { view?.map.zoomOut({ duration: reducedMotion() ? 0 : 300 }) },
    fitAll() { fitTo(shapes.filter((x) => !hidden.has(x.kind)), !reducedMotion()) },
    setData(v: MapFeatureCollection | undefined) {
      opts = { ...opts, data: v as MapFeatureCollection }
      read(v)
      if (!shapes.some((x) => x.uid === selected)) selected = ''
      hover = -1
      if (view?.map.isStyleLoaded()) paint(view.map)
      if (view) place(view.map)
      else refresh()
    },
    setKinds(v: MapKind[] | undefined) {
      opts = { ...opts, kinds: v }
      api.setData(opts.data)
    },
    setCenter(v: LngLat | undefined) {
      opts = { ...opts, center: v }
      if (v && view && !atCenter(view.map, v)) view.map.easeTo({ center: v, duration: reducedMotion() ? 0 : 600 })
    },
    setZoom(v: number | undefined) {
      opts = { ...opts, zoom: v }
      if (v !== undefined && view && !atZoom(view.map, v)) view.map.easeTo({ zoom: v, duration: reducedMotion() ? 0 : 400 })
    },
    setSelected(v: string | undefined) {
      if ((v ?? '') !== selected) api.select(v ?? '')
    },
    setMapStyle(v: string | undefined) {
      opts = { ...opts, mapStyle: v }
      view?.setStyle(v)
      refresh()
    },
    setOptions(v: Partial<Options>) {
      opts = { ...opts, ...v }
    },
    destroy() {
      unkey()
      view?.destroy()
      view = null
    },
  }
  return api
}
