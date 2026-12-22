// Dot map: the land drawn as a grid of dots, with places glowing on it, each sized by its value
// and breathing. Pointing at a place shows its value; the busiest places are listed beside it,
// and a place that grows (live visitors, say) flashes.
import { geoPath } from 'd3-geo'
import { store } from '@uispace/core/store'
import { formatter } from '@uispace/core/chart-scale'
import { whenVisible, speakTips } from '@uispace/core/chart-kit'
import { features, notAntarctica, fitWorld, type GeoInput, type MapProjection } from './map-kit'
import type { MapPoint } from './flow-map'

export type { GeoInput, MapProjection } from './map-kit'
export type { MapPoint } from './flow-map'
type Options = { geo: GeoInput; points?: MapPoint[]; object?: string; projection?: MapProjection; spacing?: number; top?: number; label?: string; format?: Intl.NumberFormatOptions }

const W = 960

export function createDotMap(options: Options) {
  let { geo, points = [], object, spacing = 9, top = 5, label = 'Total' } = options
  let proj = options.projection
  let fmt = formatter(options.format)
  let shown = false
  let active = -1
  let stops: (() => void)[] = []
  let fit = fitWorld([], proj, W)
  let dots = ''
  const seen = new Map<string, number>()
  const flash = new Map<string, number>()

  // The grid: the land is drawn once through the projection (which clips it at the map's edges),
  // then each row of dots is filled between the outline's crossings. One pass over the outline,
  // instead of asking for every dot whether it is on land.
  const layout = () => {
    const list = features(geo, object).filter(notAntarctica)
    fit = fitWorld(list, proj, W)
    const step = Math.max(4, spacing)
    const cols = Math.ceil((W - step / 2) / step)
    const rows = Math.ceil((fit.height - step / 2) / step)
    const land = new Uint8Array(Math.max(0, cols * rows))
    for (const f of list) {
      const cross: number[][] = Array.from({ length: rows }, () => [])
      let sx = 0, sy = 0, px = 0, py = 0
      const edge = (x: number, y: number) => {
        if (y !== py) {
          const [x0, y0, x1, y1] = y > py ? [px, py, x, y] : [x, y, px, py]
          // The rows whose centre line is in [y0, y1).
          const to = Math.min(rows, Math.ceil((y1 - step / 2) / step))
          for (let r = Math.max(0, Math.ceil((y0 - step / 2) / step)); r < to; r++) {
            cross[r].push(x0 + ((r * step + step / 2 - y0) / (y1 - y0)) * (x1 - x0))
          }
        }
        px = x
        py = y
      }
      const pen = {
        beginPath() {},
        moveTo(x: number, y: number) { sx = px = x; sy = py = y },
        lineTo: edge,
        closePath() { edge(sx, sy) },
        arc() {},
      }
      geoPath(fit.projection, pen)(f)
      cross.forEach((xs, r) => {
        xs.sort((m, n) => m - n)
        for (let i = 0; i + 1 < xs.length; i += 2) {
          for (let c = Math.max(0, Math.ceil((xs[i] - step / 2) / step)); c < cols && c * step + step / 2 < xs[i + 1]; c++) land[r * cols + c] = 1
        }
      })
    }
    let d = ''
    for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) if (land[r * cols + c]) d += `M${(c * step + step / 2).toFixed(1)} ${(r * step + step / 2).toFixed(1)}h0`
    dots = d
  }

  const build = () => {
    const H = fit.height
    const max = Math.max(1, ...points.map((p) => p.value ?? 0))
    const sum = points.reduce((s, p) => s + (p.value ?? 0), 0)
    const places = points.map((p, i) => {
      const [x, y] = fit.projection([p.lng, p.lat]) ?? [0, 0]
      const v = p.value ?? 0
      return {
        id: p.id,
        key: `${p.id}-${flash.get(p.id) ?? 0}`,
        index: i,
        x: x.toFixed(1),
        y: y.toFixed(1),
        r: (2.5 + Math.sqrt(v / max) * 6).toFixed(2),
        delay: `${((i * 0.43) % 2.2).toFixed(2)}s`,
        flash: (flash.get(p.id) ?? 0) > 0,
        active: i === active,
        aria: `${p.label}: ${fmt(v)}`,
      }
    })
    const ranked = points.map((p, i) => ({ p, i })).sort((a, b) => (b.p.value ?? 0) - (a.p.value ?? 0)).slice(0, Math.max(0, top))
    const hit = points[active]
    const at = hit ? fit.projection([hit.lng, hit.lat]) : null
    return {
      dots,
      places,
      shown,
      label,
      total: fmt(sum),
      ranked: ranked.map(({ p, i }) => ({ id: p.id, index: i, label: p.label, value: fmt(p.value ?? 0), share: `${Math.round(((p.value ?? 0) / max) * 100)}%`, active: i === active })),
      tip: hit && at ? { label: hit.label, value: fmt(hit.value ?? 0), x: `${(at[0] / W) * 100}%`, y: `${(at[1] / H) * 100}%`, below: at[1] / H < 0.3 } : null,
      box: `0 0 ${W} ${H}`,
      ratio: `${W} / ${H}`,
      summary: `${label}: ${fmt(sum)} across ${points.length} places`,
    }
  }

  layout()
  for (const p of points) seen.set(p.id, p.value ?? 0)
  const s = store(build())
  const refresh = () => s.set(build())
  const setActive = (i: number) => {
    if (i === active) return
    active = i
    refresh()
  }

  return {
    ...s,
    mount(el?: HTMLElement) {
      const plot = el?.querySelector('[data-slot="dot-map-plot"]') as HTMLElement | null
      if (!plot) return
      const move = (e: PointerEvent) => {
        const t = (e.target as Element | null)?.closest?.('[data-index]')
        setActive(t ? Number(t.getAttribute('data-index')) : -1)
      }
      const leave = () => setActive(-1)
      const key = (e: KeyboardEvent) => {
        const n = points.length
        if (e.key === 'ArrowRight' || e.key === 'ArrowDown') setActive(Math.min(n - 1, active + 1))
        else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') setActive(active < 0 ? n - 1 : Math.max(0, active - 1))
        else if (e.key === 'Home') setActive(0)
        else if (e.key === 'End') setActive(n - 1)
        else if (e.key === 'Escape') setActive(-1)
        else return
        e.preventDefault()
      }
      plot.addEventListener('pointermove', move)
      plot.addEventListener('pointerleave', leave)
      plot.addEventListener('keydown', key)
      const quiet = speakTips(plot)
      plot.addEventListener('blur', leave)
      stops.push(() => {
        plot.removeEventListener('pointermove', move)
        plot.removeEventListener('pointerleave', leave)
        plot.removeEventListener('keydown', key)
        quiet()
        plot.removeEventListener('blur', leave)
      })
      stops.push(whenVisible(el, () => requestAnimationFrame(() => {
        shown = true
        refresh()
      })))
    },
    /** Lights the place at `index` (-1 clears). */
    highlight: setActive,
    // The adapters hand every prop over again when they mount: the same land isn't laid out twice.
    setGeo(v: GeoInput) {
      if (v === geo) return
      geo = v
      layout()
      refresh()
    },
    setPoints(v: MapPoint[] | undefined) {
      points = v ?? []
      // A place that grew, or is new, flashes (the count keys the flash so it can repeat).
      for (const p of points) {
        const before = seen.get(p.id)
        if (before === undefined || (p.value ?? 0) > before) flash.set(p.id, (flash.get(p.id) ?? 0) + 1)
        seen.set(p.id, p.value ?? 0)
      }
      if (active >= points.length) active = -1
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
      layout()
      refresh()
    },
    setSpacing(v: number | undefined) {
      if ((v ?? 9) === spacing) return
      spacing = v ?? 9
      layout()
      refresh()
    },
    setTop(v: number | undefined) {
      top = v ?? 5
      refresh()
    },
    setLabel(v: string | undefined) {
      label = v ?? 'Total'
      refresh()
    },
    setFormat(v: Intl.NumberFormatOptions | undefined) {
      fmt = formatter(v)
      refresh()
    },
    destroy() {
      stops.forEach((f) => f())
      stops = []
    },
  }
}
