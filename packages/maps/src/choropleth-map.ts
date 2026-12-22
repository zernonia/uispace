// Choropleth: every region of a map filled by its value, in stepped shades of one colour with a
// legend of the steps. The region under the pointer (or reached with the arrows) shows its value;
// a click zooms in on it and a second click, Escape or the reset button zooms back out.
import type { Feature, Geometry } from 'geojson'
import { store } from '@uispace/core/store'
import { formatter } from '@uispace/core/chart-scale'
import { whenVisible, speakTips } from '@uispace/core/chart-kit'
import { features, featureId, featureName, notAntarctica, fitWorld, type GeoInput, type MapProjection } from './map-kit'

export type { GeoInput, MapProjection } from './map-kit'

export interface MapValue { id: string; value: number }
type Options = { geo: GeoInput; data?: MapValue[]; object?: string; projection?: MapProjection; steps?: number; label?: string; format?: Intl.NumberFormatOptions; tint?: string }

const W = 960

export function createChoroplethMap(options: Options) {
  let { geo, data = [], object, steps = 5, label = 'Value', tint } = options
  let proj = options.projection
  let fmt = formatter(options.format)
  let shown = false
  let active = -1
  let zoomed = -1
  let tip: { x: string; y: string } | null = null
  let stops: (() => void)[] = []
  let shapes: { f: Feature<Geometry>; d: string; c: [number, number]; box: [[number, number], [number, number]] }[] = []
  let H = 500

  const layout = () => {
    const fit = fitWorld(features(geo, object).filter(notAntarctica), proj, W)
    H = fit.height
    shapes = features(geo, object).filter(notAntarctica).map((f) => ({ f, d: fit.path(f) ?? '', c: fit.path.centroid(f) as [number, number], box: fit.path.bounds(f) as [[number, number], [number, number]] }))
  }

  const build = () => {
    const byId = new Map(data.map((v) => [String(v.id), v.value]))
    const valueOf = (f: Feature) => byId.get(featureId(f)) ?? byId.get(featureName(f))
    const values = shapes.map((s) => valueOf(s.f)).filter((v): v is number => Number.isFinite(v))
    const lo = values.length ? Math.min(...values) : 0
    const hi = values.length ? Math.max(...values) : 1
    const n = Math.max(2, Math.min(9, Math.round(steps)))
    const span = hi - lo || 1
    const bin = (v: number) => Math.min(n - 1, Math.floor(((v - lo) / span) * n))
    const shade = (i: number) => `color-mix(in oklab, ${tint ?? 'var(--us-map-tint)'} ${Math.round(18 + (i / (n - 1)) * 82)}%, var(--us-map-land))`
    const areas = shapes.map((s, i) => {
      const v = valueOf(s.f)
      const has = Number.isFinite(v)
      return {
        id: featureId(s.f) || String(i),
        d: s.d,
        index: i,
        color: has ? shade(bin(v as number)) : 'var(--us-map-land)',
        has,
        active: i === active,
        dim: zoomed >= 0 && i !== zoomed,
        aria: `${featureName(s.f)}: ${has ? fmt(v as number) : 'no data'}`,
      }
    })
    const legend = Array.from({ length: n }, (_, i) => ({ id: String(i), color: shade(i), label: fmt(lo + (span * i) / n) }))
    const hit = shapes[active]
    const hv = hit ? valueOf(hit.f) : undefined
    // The zoom: the clicked region's box, scaled to fill most of the view.
    let view = { x: '0px', y: '0px', k: '1' }
    if (zoomed >= 0 && shapes[zoomed]) {
      const [[x0, y0], [x1, y1]] = shapes[zoomed].box
      const k = Math.max(1, Math.min(8, 0.8 / Math.max((x1 - x0) / W, (y1 - y0) / H)))
      const cx = (x0 + x1) / 2
      const cy = (y0 + y1) / 2
      view = { x: `${((W / 2 - cx * k) / W) * 100}%`, y: `${((H / 2 - cy * k) / H) * 100}%`, k: String(Math.round(k * 1000) / 1000) }
    }
    return {
      areas,
      legend,
      shown,
      label,
      zoomed: zoomed >= 0,
      view,
      box: `0 0 ${W} ${H}`,
      ratio: `${W} / ${H}`,
      low: fmt(lo),
      high: fmt(hi),
      tip: hit ? { label: featureName(hit.f), value: Number.isFinite(hv) ? fmt(hv as number) : 'No data', x: tip?.x ?? `${(hit.c[0] / W) * 100}%`, y: tip?.y ?? `${(hit.c[1] / H) * 100}%`, below: parseFloat(tip?.y ?? `${(hit.c[1] / H) * 100}`) < 30 } : null,
      summary: `${label} by region, from ${fmt(lo)} to ${fmt(hi)}`,
    }
  }

  layout()
  const s = store(build())
  const refresh = () => s.set(build())
  const setActive = (i: number, at?: { x: string; y: string } | null) => {
    if (i === active && !at) return
    active = i
    tip = at ?? null
    refresh()
  }

  const api = {
    ...s,
    mount(el?: HTMLElement) {
      const plot = el?.querySelector('[data-slot="choropleth-map-plot"]') as HTMLElement | null
      if (!plot) return
      const indexAt = (e: Event) => {
        const t = (e.target as Element | null)?.closest?.('[data-index]')
        return t ? Number(t.getAttribute('data-index')) : -1
      }
      const move = (e: PointerEvent) => {
        const r = plot.getBoundingClientRect()
        const i = indexAt(e)
        setActive(i, i >= 0 ? { x: `${((e.clientX - r.left) / r.width) * 100}%`, y: `${((e.clientY - r.top) / r.height) * 100}%` } : null)
      }
      const leave = () => setActive(-1)
      const click = (e: MouseEvent) => {
        if ((e.target as Element).closest('button')) return
        const i = indexAt(e)
        api.zoom(i < 0 || i === zoomed ? -1 : i)
      }
      // Arrows walk the regions west to east.
      const order = () => shapes.map((sh, i) => ({ i, x: sh.c[0] })).filter((o) => Number.isFinite(o.x)).sort((a, b) => a.x - b.x).map((o) => o.i)
      const key = (e: KeyboardEvent) => {
        const o = order()
        const at = o.indexOf(active)
        if (e.key === 'ArrowRight' || e.key === 'ArrowDown') setActive(o[Math.min(o.length - 1, at + 1)] ?? -1)
        else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') setActive(o[at < 0 ? o.length - 1 : Math.max(0, at - 1)] ?? -1)
        else if (e.key === 'Home') setActive(o[0] ?? -1)
        else if (e.key === 'End') setActive(o[o.length - 1] ?? -1)
        else if (e.key === 'Enter' && active >= 0) api.zoom(active === zoomed ? -1 : active)
        else if (e.key === 'Escape') {
          setActive(-1)
          api.zoom(-1)
        } else return
        e.preventDefault()
      }
      plot.addEventListener('pointermove', move)
      plot.addEventListener('pointerleave', leave)
      plot.addEventListener('click', click)
      plot.addEventListener('keydown', key)
      const quiet = speakTips(plot)
      stops.push(() => {
        plot.removeEventListener('pointermove', move)
        plot.removeEventListener('pointerleave', leave)
        plot.removeEventListener('click', click)
        plot.removeEventListener('keydown', key)
        quiet()
      })
      stops.push(whenVisible(el, () => requestAnimationFrame(() => {
        shown = true
        refresh()
      })))
    },
    /** Zooms in on the region at `index` (-1 zooms back out). */
    zoom(index: number) {
      zoomed = index >= 0 && index < shapes.length ? index : -1
      refresh()
    },
    reset() {
      api.zoom(-1)
    },
    highlight: (i: number) => setActive(i),
    setGeo(v: GeoInput) {
      if (v === geo) return
      geo = v
      active = zoomed = -1
      layout()
      refresh()
    },
    setData(v: MapValue[] | undefined) {
      data = v ?? []
      refresh()
    },
    setObject(v: string | undefined) {
      if (v === object) return
      object = v
      layout()
      refresh()
    },
    setProjection(v: MapProjection | undefined) {
      if (v === proj) return
      proj = v
      zoomed = -1
      layout()
      refresh()
    },
    setSteps(v: number | undefined) {
      steps = v ?? 5
      refresh()
    },
    setLabel(v: string | undefined) {
      label = v ?? 'Value'
      refresh()
    },
    setFormat(v: Intl.NumberFormatOptions | undefined) {
      fmt = formatter(v)
      refresh()
    },
    setTint(v: string | undefined) {
      tint = v
      refresh()
    },
    destroy() {
      stops.forEach((f) => f())
      stops = []
    },
  }
  return api
}
