// Cluster map: many points on a street map, gathered into counted bubbles that split apart as you
// zoom in. Clicking a bubble zooms to where it splits; clicking a point opens its card. Points are
// coloured by value in three steps, with a legend.
import type { GeoJSONSource } from 'maplibre-gl'
import type { Marker } from 'maplibre-gl'
import { maplibre } from './maplibre'
import type { Map as MapLibre } from 'maplibre-gl'
import { store } from '@uispace/core/store'
import { formatter } from '@uispace/core/chart-scale'
import { reducedMotion } from '@uispace/core/chart-kit'
import { setSource, setLayer, themeColor, ATTRIBUTION, type LngLat } from './tile-kit'
import { tryOpenMap } from './tile-safe'
import { reportMap, atCenter, atZoom, type Viewport, type MapInstance } from './tile-kit'
import type { MapPoint } from './flow-map'

export type { LngLat, Viewport, MapInstance } from './tile-kit'
export type { MapPoint } from './flow-map'
type Options = {
  points: MapPoint[]
  center?: LngLat
  zoom?: number
  /** Pixels within which points gather into a bubble. Default 50. */
  radius?: number
  label?: string
  format?: Intl.NumberFormatOptions
  mapStyle?: string
  onSelect?: (e: { id: string }) => void
  onViewportChange?: (e: Viewport) => void
  onMapLoad?: (e: { map: MapInstance }) => void
}

export function createClusterMap(options: Options) {
  let opts = options
  let points = options.points ?? []
  let fmt = formatter(options.format)
  let ready = false
  let open = ''
  let card: { x: string; y: string; below: boolean } | null = null
  let view: ReturnType<typeof tryOpenMap> = null
  let bubbles = new Map<number, Marker>()
  let unkey = () => {}

  const range = () => {
    const v = points.map((p) => p.value ?? 0)
    const lo = v.length ? Math.min(...v) : 0
    const hi = v.length ? Math.max(...v) : 1
    return { lo, hi, a: lo + (hi - lo) / 3, b: lo + ((hi - lo) * 2) / 3 }
  }
  const build = () => {
    const p = points.find((x) => x.id === open)
    const r = range()
    return {
      ready,
      count: new Intl.NumberFormat().format(points.length),
      label: opts.label ?? 'Points',
      legend: [
        { id: 'low', label: `${fmt(r.lo)}–${fmt(r.a)}` },
        { id: 'mid', label: `${fmt(r.a)}–${fmt(r.b)}` },
        { id: 'high', label: `${fmt(r.b)}+` },
      ],
      card: p && card ? { label: p.label, value: p.value === undefined ? '' : fmt(p.value), where: `${Math.abs(p.lat).toFixed(2)}°${p.lat >= 0 ? 'N' : 'S'}, ${Math.abs(p.lng).toFixed(2)}°${p.lng >= 0 ? 'E' : 'W'}`, x: card.x, y: card.y, below: card.below } : null,
      attribution: opts.mapStyle ? '' : ATTRIBUTION,
      summary: `${points.length} ${(opts.label ?? 'points').toLowerCase()} on a map`,
    }
  }
  const s = store(build())
  const refresh = () => s.set(build())

  const data = () => ({ type: 'FeatureCollection' as const, features: points.map((p) => ({ type: 'Feature' as const, properties: { id: p.id, value: p.value ?? 0 }, geometry: { type: 'Point' as const, coordinates: [p.lng, p.lat] } })) })
  const paint = (map: MapLibre) => {
    const host = map.getContainer()
    const r = range()
    const c = [themeColor(host, '--us-map-low', '#7cc4fa'), themeColor(host, '--us-map-mid', '#f6b44b'), themeColor(host, '--us-map-high', '#e5484d')]
    const casing = themeColor(host, '--us-map-casing', '#ffffff')
    setSource(map, 'us-points', data(), { cluster: true, clusterRadius: opts.radius ?? 50, clusterMaxZoom: 14 })
    setLayer(map, { id: 'us-points', type: 'circle', source: 'us-points', filter: ['!', ['has', 'point_count']], paint: { 'circle-color': ['step', ['get', 'value'], c[0], r.a, c[1], r.b, c[2]], 'circle-radius': ['interpolate', ['linear'], ['get', 'value'], r.lo, 5, r.hi, 9], 'circle-stroke-color': casing, 'circle-stroke-width': 1.5 } })
    // Clusters are drawn as HTML bubbles; this keeps the source's clusters rendered (and queryable).
    setLayer(map, { id: 'us-clusters', type: 'circle', source: 'us-points', filter: ['has', 'point_count'], paint: { 'circle-radius': 1, 'circle-opacity': 0 } })
  }
  // Bubbles for the clusters in view, kept as markers so they move with the map.
  const sync = () => {
    const map = view?.map
    if (!map || !map.getSource('us-points') || !map.isSourceLoaded('us-points')) return
    const seen = new Set<number>()
    for (const f of map.querySourceFeatures('us-points')) {
      const p = f.properties as { cluster?: boolean; cluster_id?: number; point_count?: number }
      if (!p.cluster || p.cluster_id === undefined || seen.has(p.cluster_id)) continue
      seen.add(p.cluster_id)
      if (bubbles.has(p.cluster_id)) continue
      const n = p.point_count ?? 0
      const b = document.createElement('button')
      b.type = 'button'
      b.setAttribute('data-slot', 'cluster-map-bubble')
      b.setAttribute('data-size', n >= 100 ? 'lg' : n >= 25 ? 'md' : 'sm')
      b.setAttribute('aria-label', `${n} ${(opts.label ?? 'points').toLowerCase()}, zoom in`)
      // MapLibre places the marker with its transform: the bubble is drawn by a child.
      const face = document.createElement('span')
      face.textContent = n >= 1000 ? `${(n / 1000).toFixed(1)}k` : String(n)
      b.append(face)
      const at = (f.geometry as GeoJSON.Point).coordinates as LngLat
      const id = p.cluster_id
      b.addEventListener('click', async (e) => {
        e.stopPropagation()
        const src = map.getSource('us-points') as GeoJSONSource
        const z = await src.getClusterExpansionZoom(id)
        map.easeTo({ center: at, zoom: z + 0.2, duration: reducedMotion() ? 0 : 600 })
      })
      bubbles.set(id, new (maplibre().Marker)({ element: b }).setLngLat(at).addTo(map))
    }
    for (const [id, m] of bubbles) if (!seen.has(id)) {
      m.remove()
      bubbles.delete(id)
    }
  }
  const place = (map: MapLibre) => {
    const p = points.find((x) => x.id === open)
    if (p) {
      const xy = map.project([p.lng, p.lat])
      const c = map.getContainer()
      card = { x: `${xy.x}px`, y: `${xy.y}px`, below: xy.y < 150 }
      if (xy.x < -40 || xy.y < -40 || xy.x > c.clientWidth + 40 || xy.y > c.clientHeight + 40) card = null
    } else card = null
    refresh()
  }

  const api = {
    ...s,
    mount(el?: HTMLElement) {
      const box = el?.querySelector('[data-slot="cluster-map-canvas"]') as HTMLElement | null
      if (!box) return
      view = tryOpenMap(box, { center: opts.center ?? [150, 10], zoom: opts.zoom ?? 1.4, mapStyle: opts.mapStyle, onStyle: paint, onMove: place })
      if (!view) return
      const map = view.map
      reportMap(map, () => opts)
      map.on('render', sync)
      // Shown once the first tiles are in (the canvas fades in then).
      map.once('idle', () => {
        ready = true
        refresh()
      })
      map.once('load', () => {
        if (!opts.center && points.length) view?.fit(points.map((p) => [p.lng, p.lat]), { animate: false, padding: 40 })
        refresh()
      })
      map.on('click', 'us-points', (e) => {
        const id = (e.features?.[0]?.properties as { id?: string } | undefined)?.id
        if (id) api.select(id)
      })
      map.on('click', (e) => {
        if (open && !map.queryRenderedFeatures(e.point, { layers: ['us-points'] }).length) api.select('')
      })
      map.on('mouseenter', 'us-points', () => (map.getCanvas().style.cursor = 'pointer'))
      map.on('mouseleave', 'us-points', () => (map.getCanvas().style.cursor = ''))
      const key = (e: KeyboardEvent) => {
        if (e.key === 'Escape' && open) {
          api.select('')
          e.preventDefault()
        }
      }
      el?.addEventListener('keydown', key)
      unkey = () => el?.removeEventListener('keydown', key)
    },
    /** Opens the card of the point with this id ('' closes it). */
    select(id: string) {
      open = points.some((p) => p.id === id) ? id : ''
      if (view) place(view.map)
      else refresh()
      if (open) opts.onSelect?.({ id: open })
    },
    zoomIn() {
      view?.map.zoomIn({ duration: reducedMotion() ? 0 : 300 })
    },
    zoomOut() {
      view?.map.zoomOut({ duration: reducedMotion() ? 0 : 300 })
    },
    fitAll() {
      view?.fit(points.map((p) => [p.lng, p.lat]), { padding: 40, animate: !reducedMotion() })
    },
    setPoints(v: MapPoint[]) {
      points = v ?? []
      if (!points.some((p) => p.id === open)) open = ''
      bubbles.forEach((m) => m.remove())
      bubbles = new Map()
      if (view?.map.isStyleLoaded()) paint(view.map)
      refresh()
    },
    setCenter(v: LngLat | undefined) {
      opts = { ...opts, center: v }
      if (v && view && !atCenter(view.map, v)) view.map.easeTo({ center: v, duration: reducedMotion() ? 0 : 600 })
    },
    setZoom(v: number | undefined) {
      opts = { ...opts, zoom: v }
      if (v !== undefined && view && !atZoom(view.map, v)) view.map.easeTo({ zoom: v, duration: reducedMotion() ? 0 : 400 })
    },
    setRadius(v: number | undefined) {
      opts = { ...opts, radius: v }
      bubbles.forEach((m) => m.remove())
      bubbles = new Map()
      if (view?.map.isStyleLoaded()) paint(view.map)
    },
    setLabel(v: string | undefined) {
      opts = { ...opts, label: v }
      refresh()
    },
    setFormat(v: Intl.NumberFormatOptions | undefined) {
      fmt = formatter(v)
      refresh()
    },
    setMapStyle(v: string | undefined) {
      opts = { ...opts, mapStyle: v }
      bubbles.forEach((m) => m.remove())
      bubbles = new Map()
      view?.setStyle(v)
      refresh()
    },
    setOptions(v: Partial<Options>) {
      opts = { ...opts, ...v }
    },
    destroy() {
      unkey()
      bubbles.forEach((m) => m.remove())
      bubbles = new Map()
      view?.destroy()
      view = null
    },
  }
  return api
}
