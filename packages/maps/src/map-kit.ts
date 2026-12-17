// Shared by the maps: geography in (TopoJSON or GeoJSON), projections, colours read from the
// theme, and a watch on the page's light/dark scheme.
import { feature } from 'topojson-client'
import { geoEqualEarth, geoNaturalEarth1, geoMercator, geoEquirectangular, geoPath, type GeoProjection } from 'd3-geo'
import type { Feature, FeatureCollection, Geometry } from 'geojson'

/** A TopoJSON topology (world-atlas and the like) or a GeoJSON FeatureCollection. */
export type GeoInput = { type: 'Topology'; objects: Record<string, unknown>; arcs: unknown[]; transform?: unknown } | FeatureCollection | Feature
export type MapProjection = 'equal-earth' | 'natural-earth' | 'mercator' | 'equirectangular'
/** [longitude, latitude] in degrees. */
export type LngLat = [number, number]

/** The features of `geo`; for a topology, the object named `object` (else `countries`, else the first). */
export function features(geo: GeoInput | null | undefined, object?: string): Feature<Geometry>[] {
  if (!geo) return []
  if (geo.type === 'Topology') {
    const keys = Object.keys(geo.objects)
    const key = object && geo.objects[object] ? object : keys.includes('countries') ? 'countries' : keys[0]
    if (!key) return []
    const out = feature(geo as never, geo.objects[key] as never) as unknown as FeatureCollection | Feature
    return out.type === 'FeatureCollection' ? (out.features as Feature<Geometry>[]) : [out as Feature<Geometry>]
  }
  if (geo.type === 'FeatureCollection') return geo.features as Feature<Geometry>[]
  if (geo.type === 'Feature') return [geo as Feature<Geometry>]
  return []
}

export const featureId = (f: Feature) => String(f.id ?? f.properties?.id ?? f.properties?.name ?? '')
export const featureName = (f: Feature) => String(f.properties?.name ?? f.id ?? '')

export function projection(name: MapProjection | undefined): GeoProjection {
  if (name === 'mercator') return geoMercator()
  if (name === 'equirectangular') return geoEquirectangular()
  if (name === 'natural-earth') return geoNaturalEarth1()
  return geoEqualEarth()
}

/** Antarctica (world-atlas id 010) takes a fifth of a world map and holds no data: left out by default. */
export const notAntarctica = (f: Feature) => featureId(f) !== '010' && featureName(f) !== 'Antarctica'

let paintPot: CanvasRenderingContext2D | null = null
/**
 * The computed colour of a CSS colour (custom properties and color-mix included), as rgb() or
 * rgba(): canvas and MapLibre want sRGB, and browsers report oklch and color-mix as lab().
 */
export function resolveColor(host: Element | null | undefined, value: string): string {
  if (!host || typeof getComputedStyle === 'undefined') return value
  const probe = document.createElement('i')
  probe.style.cssText = `position:absolute;visibility:hidden;color:${value}`
  host.appendChild(probe)
  const computed = getComputedStyle(probe).color
  probe.remove()
  if (!computed || computed.startsWith('rgb')) return computed || value
  paintPot ??= document.createElement('canvas').getContext('2d', { willReadFrequently: true })
  if (!paintPot) return computed
  paintPot.clearRect(0, 0, 1, 1)
  paintPot.fillStyle = computed
  paintPot.fillRect(0, 0, 1, 1)
  const [r, g, b, a] = paintPot.getImageData(0, 0, 1, 1).data
  return a === 255 ? `rgb(${r}, ${g}, ${b})` : `rgba(${r}, ${g}, ${b}, ${(a / 255).toFixed(3)})`
}

/** The page's scheme: `data-theme` or a dark/light class on <html>, else the system setting. */
export function pageScheme(): 'light' | 'dark' {
  if (typeof document === 'undefined') return 'light'
  const html = document.documentElement
  const set = html.dataset.theme ?? html.getAttribute('data-color-scheme') ?? (html.classList.contains('dark') ? 'dark' : html.classList.contains('light') ? 'light' : '')
  if (set === 'dark' || set === 'light') return set
  return typeof matchMedia !== 'undefined' && matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
}

/** Calls `fn` whenever the page's scheme or theme changes. Returns a cleanup. */
export function watchTheme(fn: () => void) {
  if (typeof document === 'undefined') return () => {}
  const mo = new MutationObserver(() => fn())
  mo.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme', 'class', 'style', 'data-color-scheme'] })
  const mq = typeof matchMedia !== 'undefined' ? matchMedia('(prefers-color-scheme: dark)') : null
  mq?.addEventListener('change', fn)
  return () => {
    mo.disconnect()
    mq?.removeEventListener('change', fn)
  }
}

/** Size of `el` now and on every resize. Returns a cleanup. */
export function watchSize(el: HTMLElement, fn: (w: number, h: number) => void) {
  const ro = new ResizeObserver(() => fn(el.clientWidth, el.clientHeight))
  ro.observe(el)
  fn(el.clientWidth, el.clientHeight)
  return () => ro.disconnect()
}

/** Fits `list` to `width` with projection `name`: the projection, a path for it and the height used. */
export function fitWorld(list: Feature<Geometry>[], name: MapProjection | undefined, width: number) {
  const p = projection(name)
  const fc = { type: 'FeatureCollection' as const, features: list }
  p.fitWidth(width, fc)
  const [[, y0], [, y1]] = geoPath(p).bounds(fc)
  p.translate([p.translate()[0], p.translate()[1] - y0])
  return { projection: p, path: geoPath(p), height: Math.max(1, Math.ceil(y1 - y0)) }
}
