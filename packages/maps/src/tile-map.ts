// Tile map: a real, draggable street map (MapLibre on CARTO's basemaps, light or dark with the
// page) with markers on it. Choosing a marker flies to it and opens its card; the buttons zoom,
// point the map north again and fit every marker in view.
import type { Marker } from 'maplibre-gl'
import { maplibre } from './maplibre'
import type { Map as MapLibre } from 'maplibre-gl'
import { store } from '@uispace/core/store'
import { reducedMotion } from '@uispace/core/chart-kit'
import { ATTRIBUTION, type LngLat } from './tile-kit'
import { tryOpenMap } from './tile-safe'
import { reportMap, atCenter, atZoom, type Viewport, type MapInstance } from './tile-kit'

export type { LngLat, Viewport, MapInstance } from './tile-kit'
export interface MapMarker { id: string; label: string; lng: number; lat: number; detail?: string; color?: string }
type Options = {
  markers?: MapMarker[]
  center?: LngLat
  zoom?: number
  selected?: string
  mapStyle?: string
  onSelect?: (e: { id: string }) => void
  onViewportChange?: (e: Viewport) => void
  onMapLoad?: (e: { map: MapInstance }) => void
}

export function createTileMap(options: Options) {
  let opts = options
  let markers = options.markers ?? []
  let selected = options.selected ?? ''
  let ready = false
  let bearing = 0
  let zoom = options.zoom ?? 12
  let card: { x: string; y: string; below: boolean } | null = null
  let view: ReturnType<typeof tryOpenMap> = null
  let pins = new Map<string, Marker>()
  let stops: (() => void)[] = []

  const build = () => {
    const m = markers.find((x) => x.id === selected)
    return {
      ready,
      bearing: `${-bearing}deg`,
      rotated: Math.abs(bearing) > 0.5,
      zoomedIn: zoom >= 19.5,
      zoomedOut: zoom <= 1,
      card: m && card ? { label: m.label, detail: m.detail ?? '', x: card.x, y: card.y, below: card.below } : null,
      attribution: opts.mapStyle ? '' : ATTRIBUTION,
      summary: `Map with ${markers.length} places: ${markers.map((x) => x.label).join(', ')}`,
    }
  }
  const s = store(build())
  const refresh = () => s.set(build())

  // The card follows its marker as the map moves.
  const place = (map: MapLibre) => {
    bearing = map.getBearing()
    zoom = map.getZoom()
    const m = markers.find((x) => x.id === selected)
    if (m) {
      const p = map.project([m.lng, m.lat])
      const c = map.getContainer()
      card = { x: `${p.x}px`, y: `${p.y}px`, below: p.y < 150 }
      if (p.x < -40 || p.y < -40 || p.x > c.clientWidth + 40 || p.y > c.clientHeight + 40) card = null
    } else card = null
    refresh()
  }

  const pinsFor = () => {
    if (!view) return
    const map = view.map
    for (const [id, pin] of pins) if (!markers.some((m) => m.id === id)) {
      pin.remove()
      pins.delete(id)
    }
    markers.forEach((m, i) => {
      let pin = pins.get(m.id)
      if (!pin) {
        const b = document.createElement('button')
        b.type = 'button'
        b.setAttribute('data-slot', 'tile-map-marker')
        // MapLibre places the marker with its transform: the pin is drawn by a child.
        const pinShape = document.createElement('span')
        pinShape.append(document.createElement('i'))
        b.append(pinShape)
        b.addEventListener('click', (e) => {
          e.stopPropagation()
          api.select(m.id)
        })
        pin = new (maplibre().Marker)({ element: b, anchor: 'bottom' }).setLngLat([m.lng, m.lat]).addTo(map)
        pins.set(m.id, pin)
      } else pin.setLngLat([m.lng, m.lat])
      const el = pin.getElement()
      el.setAttribute('aria-label', m.label)
      el.style.setProperty('--i', String(i))
      if (m.color) el.style.setProperty('--c', m.color)
      else el.style.removeProperty('--c')
      el.toggleAttribute('data-selected', m.id === selected)
      el.setAttribute('aria-pressed', m.id === selected ? 'true' : 'false')
    })
  }

  const api = {
    ...s,
    mount(el?: HTMLElement) {
      const box = el?.querySelector('[data-slot="tile-map-canvas"]') as HTMLElement | null
      if (!box) return
      const start = markers.find((m) => m.id === selected)
      view = tryOpenMap(box, {
        center: opts.center ?? (start ? [start.lng, start.lat] : markers[0] ? [markers[0].lng, markers[0].lat] : undefined),
        zoom: opts.zoom ?? 12,
        mapStyle: opts.mapStyle,
        onMove: place,
      })
      if (!view) return
      const map = view.map
      reportMap(map, () => opts)
      // Shown once the first tiles are in (the canvas fades in then).
      map.once('idle', () => {
        ready = true
        refresh()
      })
      map.once('load', () => {
        if (!opts.center && markers.length > 1 && !start) view?.fit(markers.map((m) => [m.lng, m.lat]), { animate: false })
        place(map)
      })
      map.on('click', () => {
        if (selected) api.select('')
      })
      pinsFor()
      const key = (e: KeyboardEvent) => {
        if (e.key === 'Escape' && selected) {
          api.select('')
          e.preventDefault()
        }
      }
      el?.addEventListener('keydown', key)
      stops.push(() => el?.removeEventListener('keydown', key))
    },
    /** Opens the card of the marker with this id and flies to it ('' closes the card). */
    select(id: string) {
      selected = markers.some((m) => m.id === id) ? id : ''
      pinsFor()
      const m = markers.find((x) => x.id === selected)
      if (m && view) view.map.easeTo({ center: [m.lng, m.lat], zoom: Math.max(view.map.getZoom(), 14), duration: reducedMotion() ? 0 : 700, offset: [0, 60] })
      if (view) place(view.map)
      else refresh()
      if (selected) opts.onSelect?.({ id: selected })
    },
    zoomIn() {
      view?.map.zoomIn({ duration: reducedMotion() ? 0 : 300 })
    },
    zoomOut() {
      view?.map.zoomOut({ duration: reducedMotion() ? 0 : 300 })
    },
    /** Points the map north again. */
    north() {
      view?.map.easeTo({ bearing: 0, pitch: 0, duration: reducedMotion() ? 0 : 500 })
    },
    /** Fits every marker in view. */
    fitAll() {
      view?.fit(markers.map((m) => [m.lng, m.lat]), { animate: !reducedMotion() })
    },
    setMarkers(v: MapMarker[] | undefined) {
      markers = v ?? []
      if (!markers.some((m) => m.id === selected)) selected = ''
      pinsFor()
      if (view) place(view.map)
      else refresh()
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
      stops.forEach((f) => f())
      stops = []
      pins.forEach((p) => p.remove())
      pins = new Map()
      view?.destroy()
      view = null
    },
  }
  return api
}
