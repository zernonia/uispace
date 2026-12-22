// Flow map: places on a world map joined by arcs as thick as their flow, each with a light
// travelling along it. Pointing at a place lights its arcs and totals them; pointing at an arc
// shows its value; the arrows step through the places.
import { store } from '@uispace/core/store'
import { formatter } from '@uispace/core/chart-scale'
import { whenVisible, speakTips } from '@uispace/core/chart-kit'
import { features, notAntarctica, fitWorld, type GeoInput, type MapProjection } from './map-kit'

export type { GeoInput, MapProjection } from './map-kit'
export interface MapPoint { id: string; label: string; lng: number; lat: number; value?: number }
export interface MapFlow { from: string; to: string; value: number }
type Options = { geo: GeoInput; points: MapPoint[]; flows: MapFlow[]; object?: string; projection?: MapProjection; label?: string; format?: Intl.NumberFormatOptions }

const W = 960

export function createFlowMap(options: Options) {
  let { geo, points, flows, object, label = 'Flow' } = options
  let proj = options.projection
  let fmt = formatter(options.format)
  let shown = false
  let active = -1 // a place
  let arc = -1 // an arc
  let stops: (() => void)[] = []
  let fit = fitWorld([], proj, W)
  let land: { id: string; d: string }[] = []

  const layout = () => {
    const list = features(geo, object).filter(notAntarctica)
    fit = fitWorld(list, proj, W)
    land = list.map((f, i) => ({ id: String(f.id ?? i), d: fit.path(f) ?? '' }))
  }
  const at = (p: MapPoint) => fit.projection([p.lng, p.lat]) ?? [0, 0]

  const build = () => {
    const H = fit.height
    const byId = new Map(points.map((p, i) => [p.id, i]))
    const max = Math.max(1, ...flows.map((f) => f.value))
    const totals = points.map((p) => flows.reduce((s, f) => s + (f.from === p.id || f.to === p.id ? f.value : 0), 0))
    const maxTotal = Math.max(1, ...totals)
    const lit = active >= 0 ? points[active]?.id : undefined
    const arcs = flows.map((f, i) => {
      const a = byId.get(f.from)
      const b = byId.get(f.to)
      if (a === undefined || b === undefined) return null
      const [x0, y0] = at(points[a])
      const [x1, y1] = at(points[b])
      // A quadratic bow, always bending the same way (left of the direction of travel).
      const dx = x1 - x0
      const dy = y1 - y0
      const len = Math.hypot(dx, dy) || 1
      const bend = Math.min(160, len * 0.28)
      const cx = (x0 + x1) / 2 + (dy / len) * bend
      const cy = (y0 + y1) / 2 - (dx / len) * bend
      const on = lit ? f.from === lit || f.to === lit : arc < 0 || arc === i
      return {
        id: `${f.from}-${f.to}-${i}`,
        index: i,
        d: `M${x0.toFixed(1)},${y0.toFixed(1)} Q${cx.toFixed(1)},${cy.toFixed(1)} ${x1.toFixed(1)},${y1.toFixed(1)}`,
        width: (1 + (f.value / max) * 5).toFixed(2),
        speed: `${(1.4 + len / 260).toFixed(2)}s`,
        delay: `${((i * 0.37) % 1.6).toFixed(2)}s`,
        lit: (lit && on) || arc === i,
        dim: !on,
        mid: { x: (x0 + 2 * cx + x1) / 4, y: (y0 + 2 * cy + y1) / 4 },
      }
    }).filter((a): a is NonNullable<typeof a> => !!a)
    const spots = points.map((p) => at(p))
    const places = points.map((p, i) => {
      const [x, y] = spots[i]
      // A place with a neighbour just to its right (London beside Frankfurt) is labelled on its left.
      const crowded = spots.some(([nx, ny], j) => j !== i && nx - x > 0 && nx - x < 70 && Math.abs(ny - y) < 16)
      const left = x > W - 120 || crowded
      const near = !lit || p.id === lit || flows.some((f) => (f.from === lit && f.to === p.id) || (f.to === lit && f.from === p.id))
      return {
        id: p.id,
        index: i,
        label: p.label,
        x: x.toFixed(1),
        y: y.toFixed(1),
        r: (3 + (totals[i] / maxTotal) * 5).toFixed(2),
        // Labels sit right of the dot, or left of it near the right edge.
        anchor: (left ? 'end' : 'start') as 'start' | 'end',
        lx: (left ? x - 10 : x + 10).toFixed(1),
        active: i === active,
        dim: !near,
        aria: `${p.label}: ${fmt(totals[i])}`,
      }
    })
    let tip = null
    if (active >= 0 && points[active]) {
      const [x, y] = at(points[active])
      const n = flows.filter((f) => f.from === lit || f.to === lit).length
      tip = { label: points[active].label, value: fmt(totals[active]), note: `${n} route${n === 1 ? '' : 's'}`, x: `${(x / W) * 100}%`, y: `${(y / H) * 100}%`, below: y / H < 0.3 }
    } else if (arc >= 0 && flows[arc]) {
      const f = flows[arc]
      const a = arcs.find((x) => x.index === arc)
      const name = (id: string) => points[byId.get(id) ?? -1]?.label ?? id
      if (a) tip = { label: `${name(f.from)} → ${name(f.to)}`, value: fmt(f.value), note: label, x: `${(a.mid.x / W) * 100}%`, y: `${(a.mid.y / H) * 100}%`, below: a.mid.y / H < 0.3 }
    }
    return {
      land,
      arcs,
      places,
      shown,
      tip,
      box: `0 0 ${W} ${H}`,
      ratio: `${W} / ${H}`,
      total: fmt(flows.reduce((s, f) => s + f.value, 0)),
      summary: `${label} between ${points.length} places: ${flows.map((f) => `${f.from} to ${f.to} ${fmt(f.value)}`).join(', ')}`,
    }
  }

  layout()
  const s = store(build())
  const refresh = () => s.set(build())
  const setActive = (i: number) => {
    if (i === active && arc < 0) return
    active = i
    arc = -1
    refresh()
  }
  const setArc = (i: number) => {
    if (i === arc && active < 0) return
    arc = i
    active = -1
    refresh()
  }

  return {
    ...s,
    mount(el?: HTMLElement) {
      const plot = el?.querySelector('[data-slot="flow-map-plot"]') as HTMLElement | null
      if (!plot) return
      const move = (e: PointerEvent) => {
        const t = (e.target as Element | null)?.closest?.('[data-index]')
        const i = t ? Number(t.getAttribute('data-index')) : -1
        if (t?.getAttribute('data-slot') === 'flow-map-arc') setArc(i)
        else if (t) setActive(i)
        else if (active >= 0 || arc >= 0) {
          active = arc = -1
          refresh()
        }
      }
      const leave = () => {
        active = arc = -1
        refresh()
      }
      const key = (e: KeyboardEvent) => {
        const n = points.length
        if (e.key === 'ArrowRight' || e.key === 'ArrowDown') setActive(Math.min(n - 1, active + 1))
        else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') setActive(active < 0 ? n - 1 : Math.max(0, active - 1))
        else if (e.key === 'Home') setActive(0)
        else if (e.key === 'End') setActive(n - 1)
        else if (e.key === 'Escape') leave()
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
    /** Lights the place at `index` and its arcs (-1 clears). */
    highlight: setActive,
    setGeo(v: GeoInput) {
      if (v === geo) return
      geo = v
      layout()
      refresh()
    },
    setPoints(v: MapPoint[]) {
      points = v ?? []
      active = -1
      refresh()
    },
    setFlows(v: MapFlow[]) {
      flows = v ?? []
      arc = -1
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
    setLabel(v: string | undefined) {
      label = v ?? 'Flow'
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
