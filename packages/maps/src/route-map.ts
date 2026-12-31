// Route map: a trip on a street map, with its alternatives. The chosen route is drawn on top and
// the others beneath it (click one, on the map or in the list, to choose it); play sends a
// vehicle along the route, the part behind it fading, with the time and distance left counting
// down.
import type { Marker } from 'maplibre-gl'
import { maplibre } from './maplibre'
import type { Map as MapLibre } from 'maplibre-gl'
import { animate } from 'animejs'
import { store } from '@uispace/core/store'
import { reducedMotion } from '@uispace/core/chart-kit'
import { setSource, setLayer, themeColor, ATTRIBUTION, type LngLat } from './tile-kit'
import { tryOpenMap } from './tile-safe'
import { reportMap, type Viewport, type MapInstance } from './tile-kit'
import type { MapMarker } from './tile-map'

export type { LngLat, Viewport, MapInstance } from './tile-kit'
export type { MapMarker } from './tile-map'
export interface MapRoute { id: string; label: string; coords: LngLat[]; distance?: number; duration?: number }
type Options = {
  routes: MapRoute[]
  stops?: MapMarker[]
  selected?: string
  mapStyle?: string
  /** Seconds the vehicle takes for the whole trip. Default 14. */
  playback?: number
  onSelect?: (e: { id: string }) => void
  onArrive?: (e: { id: string }) => void
  onViewportChange?: (e: Viewport) => void
  onMapLoad?: (e: { map: MapInstance }) => void
}

const R = 6371000
const rad = Math.PI / 180
const metres = (a: LngLat, b: LngLat) => {
  const x = (b[0] - a[0]) * rad * Math.cos(((a[1] + b[1]) / 2) * rad)
  const y = (b[1] - a[1]) * rad
  return Math.hypot(x, y) * R
}
const minutes = (s: number) => (s < 60 ? '<1 min' : s < 3600 ? `${Math.round(s / 60)} min` : `${Math.floor(s / 3600)} h ${Math.round((s % 3600) / 60)} min`)
const km = (m: number) => (m < 1000 ? `${Math.round(m / 10) * 10} m` : `${(m / 1000).toFixed(1)} km`)

export function createRouteMap(options: Options) {
  let opts = options
  let routes = options.routes ?? []
  let stops = options.stops ?? []
  let selected = options.selected && routes.some((r) => r.id === options.selected) ? options.selected : routes[0]?.id ?? ''
  let progress = 0
  let playing = false
  // When the trip last ended: a press meant for Pause can land just after, on Play again.
  let arrived = -Infinity
  let ready = false
  let view: ReturnType<typeof tryOpenMap> = null
  let vehicle: Marker | null = null
  let pins: Marker[] = []
  let run: { pause(): void } | null = null
  let stopsFns: (() => void)[] = []

  const route = () => routes.find((r) => r.id === selected) ?? routes[0]
  const lengths = (r: MapRoute | undefined) => {
    const out = [0]
    if (r) for (let i = 1; i < r.coords.length; i++) out.push(out[i - 1] + metres(r.coords[i - 1], r.coords[i]))
    return out
  }
  let cum = lengths(route())
  // The point and heading at fraction `t` of the route, and the part travelled so far.
  const at = (t: number) => {
    const r = route()
    if (!r || r.coords.length < 2) return { p: r?.coords[0] ?? ([0, 0] as LngLat), heading: 0, done: [] as LngLat[] }
    const total = cum[cum.length - 1]
    const d = Math.max(0, Math.min(1, t)) * total
    let i = 1
    while (i < cum.length - 1 && cum[i] < d) i++
    const a = r.coords[i - 1]
    const b = r.coords[i]
    const k = (d - cum[i - 1]) / Math.max(1e-9, cum[i] - cum[i - 1])
    const p: LngLat = [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k]
    const heading = Math.atan2((b[0] - a[0]) * Math.cos(a[1] * rad), b[1] - a[1]) / rad
    return { p, heading, done: [...r.coords.slice(0, i), p] }
  }

  const build = () => {
    const r = route()
    const total = r ? r.distance ?? cum[cum.length - 1] : 0
    const time = r?.duration ?? total / 8.3
    return {
      ready,
      playing,
      progress: `${(progress * 100).toFixed(2)}%`,
      percent: Math.round(progress * 100),
      done: progress >= 1,
      eta: minutes(time * (1 - progress)),
      left: km(total * (1 - progress)),
      routes: routes.map((x, i) => {
        const len = x.distance ?? lengths(x).at(-1) ?? 0
        return { id: x.id, index: i, label: x.label, time: minutes(x.duration ?? len / 8.3), distance: km(len), selected: x.id === selected, extra: x.id !== routes[0]?.id && routes[0]?.duration && x.duration ? `+${Math.max(1, Math.round((x.duration - routes[0].duration) / 60))} min` : '' }
      }),
      attribution: opts.mapStyle ? '' : ATTRIBUTION,
      summary: r ? `${r.label}: ${minutes(time)}, ${km(total)}` : 'No route',
    }
  }
  const s = store(build())
  const refresh = () => s.set(build())

  const paint = (map: MapLibre) => {
    const host = map.getContainer()
    const tint = themeColor(host, '--us-map-tint', '#2f80ed')
    const other = themeColor(host, '--us-map-route-alt', '#9aa4b2')
    const casing = themeColor(host, '--us-map-casing', '#ffffff')
    const done = themeColor(host, '--us-map-route-done', '#9aa4b2')
    const alt = routes.filter((r) => r.id !== selected)
    setSource(map, 'us-route-alt', { type: 'FeatureCollection', features: alt.map((r) => ({ type: 'Feature', properties: { id: r.id }, geometry: { type: 'LineString', coordinates: r.coords } })) })
    setSource(map, 'us-route', { type: 'Feature', properties: {}, geometry: { type: 'LineString', coordinates: route()?.coords ?? [] } })
    setSource(map, 'us-route-done', { type: 'Feature', properties: {}, geometry: { type: 'LineString', coordinates: at(progress).done } })
    const round = { 'line-join': 'round', 'line-cap': 'round' }
    setLayer(map, { id: 'us-route-alt-casing', type: 'line', source: 'us-route-alt', layout: round, paint: { 'line-color': casing, 'line-width': 9 } })
    setLayer(map, { id: 'us-route-alt', type: 'line', source: 'us-route-alt', layout: round, paint: { 'line-color': other, 'line-width': 5 } })
    setLayer(map, { id: 'us-route-casing', type: 'line', source: 'us-route', layout: round, paint: { 'line-color': casing, 'line-width': 10 } })
    setLayer(map, { id: 'us-route', type: 'line', source: 'us-route', layout: round, paint: { 'line-color': tint, 'line-width': 6 } })
    setLayer(map, { id: 'us-route-done', type: 'line', source: 'us-route-done', layout: round, paint: { 'line-color': done, 'line-width': 6 } })
  }
  const move = () => {
    const map = view?.map
    if (!map || !map.getSource('us-route-done')) return
    const { p, heading, done } = at(progress)
    ;(map.getSource('us-route-done') as unknown as { setData(d: unknown): void }).setData({ type: 'Feature', properties: {}, geometry: { type: 'LineString', coordinates: done } })
    vehicle?.setLngLat(p)
    vehicle?.getElement().style.setProperty('--heading', `${heading - map.getBearing()}deg`)
  }
  const pinStops = () => {
    pins.forEach((p) => p.remove())
    pins = []
    if (!view) return
    stops.forEach((m, i) => {
      const e = document.createElement('div')
      e.setAttribute('data-slot', 'route-map-stop')
      e.setAttribute('data-end', i === stops.length - 1 ? 'true' : 'false')
      e.setAttribute('role', 'img')
      e.setAttribute('aria-label', `${m.label}${m.detail ? `: ${m.detail}` : ''}`)
      const t = document.createElement('span')
      t.textContent = m.label
      e.append(document.createElement('i'), t)
      pins.push(new (maplibre().Marker)({ element: e, anchor: 'bottom' }).setLngLat([m.lng, m.lat]).addTo(view!.map))
    })
  }
  const fitRoute = (animate = true) => {
    const all = routes.flatMap((r) => r.coords)
    // Leave room for the panel on the left when there is room for both.
    const box = view?.map.getContainer()
    const panel = box?.parentElement?.querySelector('[data-slot="route-map-panel"]') as HTMLElement | null
    const side = panel && box && box.clientWidth > 560 ? panel.offsetWidth + 40 : 50
    view?.fit(all, { padding: { top: 50, right: 60, bottom: 50, left: side }, animate: animate && !reducedMotion() })
  }

  const api = {
    ...s,
    mount(el?: HTMLElement) {
      const box = el?.querySelector('[data-slot="route-map-canvas"]') as HTMLElement | null
      if (!box) return
      const first = route()?.coords[0]
      view = tryOpenMap(box, {
        center: first,
        zoom: 13,
        mapStyle: opts.mapStyle,
        onStyle: (map) => {
          paint(map)
          move()
        },
        onMove: () => move(),
      })
      if (!view) return
      const map = view.map
      reportMap(map, () => opts)
      const v = document.createElement('div')
      v.setAttribute('data-slot', 'route-map-vehicle')
      v.setAttribute('aria-hidden', 'true')
      v.append(document.createElement('i'))
      vehicle = new (maplibre().Marker)({ element: v }).setLngLat(first ?? [0, 0]).addTo(map)
      pinStops()
      // Shown once the first tiles are in (the canvas fades in then).
      map.once('idle', () => {
        ready = true
        refresh()
      })
      map.once('load', () => {
        fitRoute(false)
        refresh()
      })
      map.on('click', 'us-route-alt', (e) => {
        const id = (e.features?.[0]?.properties as { id?: string } | undefined)?.id
        if (id) api.select(id)
      })
      map.on('mouseenter', 'us-route-alt', () => (map.getCanvas().style.cursor = 'pointer'))
      map.on('mouseleave', 'us-route-alt', () => (map.getCanvas().style.cursor = ''))
    },
    /** Chooses the route with this id (the trip starts over). */
    select(id: string) {
      if (!routes.some((r) => r.id === id) || id === selected) return
      selected = id
      arrived = -Infinity
      cum = lengths(route())
      api.pause()
      progress = 0
      if (view?.map.isStyleLoaded()) paint(view.map)
      move()
      refresh()
      opts.onSelect?.({ id })
    },
    play() {
      if (playing) return
      if (progress >= 1) progress = 0
      playing = true
      refresh()
      const o = { t: progress }
      const secs = (opts.playback ?? 14) * (1 - progress)
      run = animate(o, {
        t: 1,
        duration: reducedMotion() ? 1 : secs * 1000,
        ease: 'linear',
        onUpdate: () => {
          progress = o.t
          move()
          refresh()
        },
        onComplete: () => {
          progress = 1
          playing = false
          arrived = performance.now()
          run = null
          move()
          refresh()
          opts.onArrive?.({ id: selected })
        },
      })
    },
    pause() {
      run?.pause()
      run = null
      if (playing) {
        playing = false
        refresh()
      }
    },
    toggle() {
      if (playing) api.pause()
      else if (performance.now() - arrived > 350) api.play()
    },
    /** Jumps the vehicle to fraction `t` (0–1) of the route. */
    seek(t: number) {
      api.pause()
      arrived = -Infinity
      progress = Math.max(0, Math.min(1, t))
      move()
      refresh()
    },
    fit() {
      fitRoute()
    },
    setRoutes(v: MapRoute[]) {
      routes = v ?? []
      if (!routes.some((r) => r.id === selected)) selected = routes[0]?.id ?? ''
      cum = lengths(route())
      progress = Math.min(progress, 1)
      if (view?.map.isStyleLoaded()) paint(view.map)
      move()
      refresh()
    },
    setStops(v: MapMarker[] | undefined) {
      stops = v ?? []
      pinStops()
    },
    setSelected(v: string | undefined) {
      if (v) api.select(v)
    },
    setMapStyle(v: string | undefined) {
      opts = { ...opts, mapStyle: v }
      view?.setStyle(v)
      refresh()
    },
    setPlayback(v: number | undefined) {
      opts = { ...opts, playback: v }
    },
    setOptions(v: Partial<Options>) {
      opts = { ...opts, ...v }
    },
    destroy() {
      run?.pause()
      run = null
      pins.forEach((p) => p.remove())
      vehicle?.remove()
      stopsFns.forEach((f) => f())
      stopsFns = []
      view?.destroy()
      view = null
    },
  }
  return api
}
