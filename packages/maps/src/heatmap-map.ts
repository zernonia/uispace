// Heatmap map: where points crowd together, as heat on a street map or a globe. Far out the
// points melt into a heat layer weighted by their value; zooming in, the heat fades and the
// points themselves appear, sized and coloured by value, and a click opens a point's card.
import type { Map as MapLibre } from 'maplibre-gl'
import { store } from '@uispace/core/store'
import { formatter } from '@uispace/core/chart-scale'
import { reducedMotion } from '@uispace/core/chart-kit'
import { setSource, setLayer, themeColor, ATTRIBUTION, reportMap, atCenter, atZoom, type LngLat, type Viewport, type MapInstance } from './tile-kit'
import { tryOpenMap } from './tile-safe'
import type { MapPoint } from './flow-map'

export type { LngLat, Viewport, MapInstance } from './tile-kit'
export type { MapPoint } from './flow-map'
type Options = {
  points: MapPoint[]
  center?: LngLat
  zoom?: number
  /** Draws the map as a globe instead of flat. */
  globe?: boolean
  /** Pixels each point spreads its heat over at zoom 1 (it grows as you zoom in). Default 18. */
  radius?: number
  label?: string
  format?: Intl.NumberFormatOptions
  mapStyle?: string
  onSelect?: (e: { id: string }) => void
  onViewportChange?: (e: Viewport) => void
  onMapLoad?: (e: { map: MapInstance }) => void
}

/** Zoom where the heat has fully given way to points. */
const POINTS_AT = 7

export function createHeatmapMap(options: Options) {
  let opts = options
  let points = options.points ?? []
  let fmt = formatter(options.format)
  let ready = false
  let open = ''
  let zoom = options.zoom ?? (options.globe ? 1.7 : 1.2)
  let card: { x: string; y: string; below: boolean } | null = null
  let view: ReturnType<typeof tryOpenMap> = null
  let unkey = () => {}

  const range = () => {
    const v = points.map((p) => p.value ?? 1)
    return { lo: v.length ? Math.min(...v) : 0, hi: v.length ? Math.max(...v) : 1 }
  }
  const build = () => {
    const p = points.find((x) => x.id === open)
    const r = range()
    return {
      ready,
      count: new Intl.NumberFormat().format(points.length),
      label: opts.label ?? 'Points',
      mode: zoom >= POINTS_AT - 1 ? 'Points' : 'Density',
      low: zoom >= POINTS_AT - 1 ? fmt(r.lo) : 'Fewer',
      high: zoom >= POINTS_AT - 1 ? fmt(r.hi) : 'More',
      steps: [1, 2, 3, 4, 5].map((n) => ({ id: `s${n}` })),
      globe: !!opts.globe,
      card: p && card ? { label: p.label, value: p.value === undefined ? '' : fmt(p.value), where: `${Math.abs(p.lat).toFixed(2)}°${p.lat >= 0 ? 'N' : 'S'}, ${Math.abs(p.lng).toFixed(2)}°${p.lng >= 0 ? 'E' : 'W'}`, x: card.x, y: card.y, below: card.below } : null,
      attribution: opts.mapStyle ? '' : ATTRIBUTION,
      summary: `Heatmap of ${points.length} ${(opts.label ?? 'points').toLowerCase()}`,
    }
  }
  const s = store(build())
  const refresh = () => s.set(build())

  const data = () => ({ type: 'FeatureCollection' as const, features: points.map((p) => ({ type: 'Feature' as const, properties: { id: p.id, value: p.value ?? 1 }, geometry: { type: 'Point' as const, coordinates: [p.lng, p.lat] } })) })
  const paint = (map: MapLibre) => {
    const host = map.getContainer()
    const r = range()
    const c = [1, 2, 3, 4, 5].map((n) => themeColor(host, `--us-map-heat-${n}`, '#f59e0b'))
    const casing = themeColor(host, '--us-map-casing', '#ffffff')
    const transparent = c[0].replace(/^rgb\((.*)\)$/, 'rgba($1, 0)')
    if (opts.globe) map.setProjection({ type: 'globe' })
    else map.setProjection({ type: 'mercator' })
    const rad = opts.radius ?? 18
    setSource(map, 'us-heat', data())
    setLayer(map, {
      id: 'us-heat', type: 'heatmap', source: 'us-heat', maxzoom: POINTS_AT + 1,
      paint: {
        'heatmap-weight': ['interpolate', ['linear'], ['get', 'value'], r.lo, 0.12, r.hi, 0.7],
        'heatmap-intensity': ['interpolate', ['linear'], ['zoom'], 0, 0.45, POINTS_AT, 1.6],
        'heatmap-radius': ['interpolate', ['linear'], ['zoom'], 0, rad * 0.8, POINTS_AT, rad * 2.2],
        // The density ramp is the data: five theme colours from faint to hot.
        'heatmap-color': ['interpolate', ['linear'], ['heatmap-density'], 0, transparent, 0.15, c[0], 0.35, c[1], 0.55, c[2], 0.75, c[3], 1, c[4]],
        'heatmap-opacity': ['interpolate', ['linear'], ['zoom'], POINTS_AT - 2, 0.9, POINTS_AT, 0],
      },
    })
    setLayer(map, {
      id: 'us-heat-points', type: 'circle', source: 'us-heat', minzoom: POINTS_AT - 2,
      paint: {
        'circle-radius': ['interpolate', ['linear'], ['get', 'value'], r.lo, 4, r.hi, 10],
        'circle-color': ['interpolate', ['linear'], ['get', 'value'], r.lo, c[1], (r.lo + r.hi) / 2, c[3], r.hi, c[4]],
        'circle-stroke-color': casing,
        'circle-stroke-width': 1.5,
        'circle-opacity': ['interpolate', ['linear'], ['zoom'], POINTS_AT - 2, 0, POINTS_AT - 1, 1],
        'circle-stroke-opacity': ['interpolate', ['linear'], ['zoom'], POINTS_AT - 2, 0, POINTS_AT - 1, 1],
      },
    })
  }
  const place = (map: MapLibre) => {
    const before = zoom >= POINTS_AT - 1
    zoom = map.getZoom()
    const p = points.find((x) => x.id === open)
    if (p) {
      const xy = map.project([p.lng, p.lat])
      const c = map.getContainer()
      card = { x: `${xy.x}px`, y: `${xy.y}px`, below: xy.y < 150 }
      if (xy.x < -40 || xy.y < -40 || xy.x > c.clientWidth + 40 || xy.y > c.clientHeight + 40) card = null
    } else card = null
    if (p || card !== null || before !== zoom >= POINTS_AT - 1) refresh()
  }

  const api = {
    ...s,
    mount(el?: HTMLElement) {
      const box = el?.querySelector('[data-slot="heatmap-map-canvas"]') as HTMLElement | null
      if (!box) return
      view = tryOpenMap(box, { center: opts.center ?? [150, 15], zoom, mapStyle: opts.mapStyle, onStyle: paint, onMove: place })
      if (!view) return
      const map = view.map
      reportMap(map, () => opts)
      map.once('idle', () => { ready = true; refresh() })
      map.on('click', 'us-heat-points', (e) => {
        const id = (e.features?.[0]?.properties as { id?: string } | undefined)?.id
        if (id) api.select(id)
      })
      map.on('click', (e) => {
        if (open && !map.queryRenderedFeatures(e.point, { layers: ['us-heat-points'] }).length) api.select('')
      })
      map.on('mouseenter', 'us-heat-points', () => (map.getCanvas().style.cursor = 'pointer'))
      map.on('mouseleave', 'us-heat-points', () => (map.getCanvas().style.cursor = ''))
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
      refresh()
      if (open) opts.onSelect?.({ id: open })
    },
    zoomIn() { view?.map.zoomIn({ duration: reducedMotion() ? 0 : 300 }) },
    zoomOut() { view?.map.zoomOut({ duration: reducedMotion() ? 0 : 300 }) },
    /** Zooms in to where single points show, around the densest spot in view. */
    showPoints() {
      const map = view?.map
      if (!map) return
      map.easeTo({ zoom: POINTS_AT, duration: reducedMotion() ? 0 : 900 })
    },
    fitAll() {
      view?.fit(points.map((p) => [p.lng, p.lat]), { padding: 30, animate: !reducedMotion() })
    },
    setPoints(v: MapPoint[]) {
      points = v ?? []
      if (!points.some((p) => p.id === open)) open = ''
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
    setGlobe(v: boolean | undefined) {
      opts = { ...opts, globe: v }
      if (view?.map.isStyleLoaded()) paint(view.map)
      refresh()
    },
    setRadius(v: number | undefined) {
      opts = { ...opts, radius: v }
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
