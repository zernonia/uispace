// Shared by the tile maps: a MapLibre map on CARTO's free vector basemaps that follows the page's
// light/dark scheme (or any style you give it), keeps its own layers across style changes,
// resizes with its box, and only zooms on the wheel once it has been clicked or focused.
import type { Map as MapLibre } from 'maplibre-gl'
import { maplibre } from './maplibre'
import { pageScheme, watchTheme, resolveColor, type LngLat } from './map-kit'

export type { LngLat } from './map-kit'
export const BASEMAPS = {
  light: 'https://basemaps.cartocdn.com/gl/positron-gl-style/style.json',
  dark: 'https://basemaps.cartocdn.com/gl/dark-matter-gl-style/style.json',
}
export const ATTRIBUTION = '© OpenStreetMap contributors © CARTO'

type Open = {
  center?: LngLat
  zoom?: number
  /** A style URL or object; leave it out for the CARTO basemap matching the page's scheme. */
  mapStyle?: string | object
  /** Runs after every style load: add sources and layers here. */
  onStyle?: (map: MapLibre) => void
  /** Runs on every camera move (and after a resize). */
  onMove?: (map: MapLibre) => void
}

export function openMap(container: HTMLElement, o: Open) {
  let mapStyle = o.mapStyle
  const styleFor = () => mapStyle ?? BASEMAPS[pageScheme()]
  let current = styleFor()
  const map = new (maplibre().Map)({
    container,
    style: current as never,
    center: o.center ?? [0, 20],
    zoom: o.zoom ?? 2,
    attributionControl: false,
    fadeDuration: 0,
    pitchWithRotate: false,
    dragRotate: true,
    touchPitch: false,
  })
  // The wheel scrolls the page until the map is clicked or focused.
  map.scrollZoom.disable()
  const engage = () => map.scrollZoom.enable()
  const release = () => map.scrollZoom.disable()
  container.addEventListener('pointerdown', engage)
  container.addEventListener('focusin', engage)
  container.addEventListener('pointerleave', release)
  map.on('style.load', () => o.onStyle?.(map))
  map.on('move', () => o.onMove?.(map))
  const stopTheme = watchTheme(() => {
    const next = styleFor()
    if (next === current) {
      // Same basemap; our layers still pick up the theme's colours.
      if (map.isStyleLoaded()) o.onStyle?.(map)
      return
    }
    current = next
    map.setStyle(next as never)
  })
  const ro = new ResizeObserver(() => {
    map.resize()
    o.onMove?.(map)
  })
  ro.observe(container)
  return {
    map,
    setStyle(v: string | object | undefined) {
      mapStyle = v
      current = styleFor()
      map.setStyle(current as never)
    },
    /** Fits the camera round these points. */
    fit(points: LngLat[], opts: { padding?: number | { top: number; right: number; bottom: number; left: number }; maxZoom?: number; animate?: boolean } = {}) {
      if (!points.length) return
      const b = new (maplibre().LngLatBounds)(points[0], points[0])
      for (const p of points) b.extend(p)
      map.fitBounds(b, { padding: opts.padding ?? 60, maxZoom: opts.maxZoom ?? 15, animate: opts.animate ?? true, duration: 800 })
    },
    destroy() {
      stopTheme()
      ro.disconnect()
      container.removeEventListener('pointerdown', engage)
      container.removeEventListener('focusin', engage)
      container.removeEventListener('pointerleave', release)
      map.remove()
    },
  }
}

/** A theme colour as rgb(), for MapLibre paint properties (they can't read CSS). */
export const themeColor = (host: Element, name: string, fallback: string) => resolveColor(host, `var(${name}, ${fallback})`)

/** Adds or replaces a GeoJSON source. */
export function setSource(map: MapLibre, id: string, data: GeoJSON.FeatureCollection | GeoJSON.Feature, extra: Record<string, unknown> = {}) {
  const src = map.getSource(id) as { setData?: (d: unknown) => void } | undefined
  if (src?.setData && !Object.keys(extra).length) src.setData(data)
  else {
    if (src) {
      for (const l of map.getStyle().layers ?? []) if ((l as { source?: string }).source === id) map.removeLayer(l.id)
      map.removeSource(id)
    }
    map.addSource(id, { type: 'geojson', data, ...extra } as never)
  }
}

/** Adds a layer, or updates its paint when it is already there. */
export function setLayer(map: MapLibre, layer: { id: string; paint?: Record<string, unknown>; layout?: Record<string, unknown> } & Record<string, unknown>, before?: string) {
  if (map.getLayer(layer.id)) {
    for (const [k, v] of Object.entries(layer.paint ?? {})) map.setPaintProperty(layer.id, k, v)
    for (const [k, v] of Object.entries(layer.layout ?? {})) map.setLayoutProperty(layer.id, k, v)
  } else map.addLayer(layer as never, before && map.getLayer(before) ? before : undefined)
}

/** The MapLibre map behind a tile map, for your own sources, layers and camera moves. */
export type MapInstance = MapLibre

/** Where the camera is: what `viewportChange` reports. */
export interface Viewport { center: LngLat; zoom: number; bearing: number }

const round = (v: number, d: number) => Math.round(v * 10 ** d) / 10 ** d
export const viewportOf = (map: MapLibre): Viewport => {
  const c = map.getCenter()
  return { center: [round(c.lng, 5), round(c.lat, 5)], zoom: round(map.getZoom(), 2), bearing: round(map.getBearing(), 1) }
}

/**
 * The events every tile map reports: `mapLoad` once with the MapLibre map (add your own layers
 * there, in `onStyle`-safe code), and `viewportChange` after every camera move settles.
 */
export function reportMap(map: MapLibre, events: () => { onViewportChange?: (v: Viewport) => void; onMapLoad?: (e: { map: MapInstance }) => void }) {
  map.once('load', () => events().onMapLoad?.({ map }))
  map.on('moveend', () => events().onViewportChange?.(viewportOf(map)))
}

/** Whether the camera is already there, so a controlled center or zoom fed back from
 *  `viewportChange` doesn't start another move. */
export const atCenter = (map: MapLibre, c: LngLat) => {
  const now = map.getCenter()
  return Math.abs(now.lng - c[0]) < 1e-4 && Math.abs(now.lat - c[1]) < 1e-4
}
export const atZoom = (map: MapLibre, z: number) => Math.abs(map.getZoom() - z) < 0.01
