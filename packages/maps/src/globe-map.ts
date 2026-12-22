// Globe: an orthographic Earth on a canvas that turns slowly by itself. Drag it to spin it (a
// fling keeps it going and slows down); places sit on it as dots, arcs between them follow great
// circles with a light running along each, and choosing a place turns the globe to face it.
import { geoOrthographic, geoPath, geoGraticule10, geoDistance, geoInterpolate } from 'd3-geo'
import type { Feature, Geometry } from 'geojson'
import { bindDrag } from '@ui-sdk/core'
import { createVelocityTracker } from '@ui-sdk/core/gesture'
import { animate } from 'animejs'
import { store } from '@uispace/core/store'
import { formatter } from '@uispace/core/chart-scale'
import { reducedMotion, speakTips } from '@uispace/core/chart-kit'
import { features, resolveColor, watchTheme, watchSize, type GeoInput } from './map-kit'
import type { MapPoint } from './flow-map'

export type { GeoInput } from './map-kit'
export type { MapPoint } from './flow-map'
export interface GlobeArc { from: string; to: string }
type Options = {
  geo: GeoInput
  markers?: MapPoint[]
  arcs?: GlobeArc[]
  object?: string
  /** Stop the slow turn (it also stops for reduced motion). */
  still?: boolean
  /** Degrees a second. Default 6. */
  speed?: number
  format?: Intl.NumberFormatOptions
  /** The place the globe faces, chosen from outside (no select event). */
  selected?: string
  /** Shows the list of places beside the globe. Default true. */
  list?: boolean
  onSelect?: (e: { id: string }) => void
}

export function createGlobeMap(options: Options) {
  let opts = options
  let { geo, markers = [], arcs = [], object } = options
  let fmt = formatter(options.format)
  let land: Feature<Geometry>[] = features(geo, object)
  let rotate: [number, number] = [-20, -18]
  let active = -1
  let selected = ''
  let dragging = false
  let stops: (() => void)[] = []
  let draw = () => {}
  let turning: { pause(): void } | null = null

  const build = () => {
    const p = markers[active]
    return {
      markers: markers.map((m, i) => ({ id: m.id, index: i, label: m.label, value: m.value === undefined ? '' : fmt(m.value), active: i === active, selected: m.id === selected })),
      dragging,
      list: opts.list !== false,
      tip: p && tipAt ? { label: p.label, value: p.value === undefined ? '' : fmt(p.value), x: tipAt.x, y: tipAt.y, below: parseFloat(tipAt.y) < 30 } : null,
      summary: `A globe with ${markers.length} places: ${markers.map((m) => m.label).join(', ')}`,
    }
  }
  let tipAt: { x: string; y: string } | null = null
  const s = store(build())
  const refresh = () => s.set(build())

  const api = {
    ...s,
    mount(el?: HTMLElement) {
      const plot = el?.querySelector('[data-slot="globe-map-plot"]') as HTMLElement | null
      const canvas = el?.querySelector('[data-slot="globe-map-canvas"]') as HTMLCanvasElement | null
      const ctx = canvas?.getContext('2d')
      if (!plot || !canvas || !ctx) return
      let w = 0
      let h = 0
      let colors = { water: '', land: '', border: '', grid: '', arc: '', light: '', dot: '', ring: '', rim: '' }
      const readColors = () => {
        const v = (name: string, fallback: string) => resolveColor(plot, `var(${name}, ${fallback})`)
        colors = {
          water: v('--us-map-water', '#eef'),
          land: v('--us-map-land', '#ccc'),
          border: v('--us-map-border', '#fff'),
          grid: v('--us-map-grid', 'rgba(0,0,0,.08)'),
          arc: v('--us-map-tint', '#39f'),
          light: v('--us-map-light', '#fff'),
          dot: v('--us-map-tint', '#39f'),
          ring: v('--us-map-tint', '#39f'),
          rim: v('--us-map-rim', 'rgba(0,0,0,.12)'),
        }
      }
      const proj = geoOrthographic().precision(0.6)
      const path = geoPath(proj, ctx)
      const grid = geoGraticule10()
      let t0 = performance.now()
      const lines = () => arcs.map((a) => {
        const A = markers.find((m) => m.id === a.from)
        const B = markers.find((m) => m.id === a.to)
        if (!A || !B) return null
        const at = geoInterpolate([A.lng, A.lat], [B.lng, B.lat])
        return { at, line: { type: 'LineString' as const, coordinates: Array.from({ length: 33 }, (_, i) => at(i / 32)) } }
      }).filter((l): l is NonNullable<typeof l> => !!l)
      let arcLines = lines()

      draw = () => {
        if (!w || !h) return
        const dpr = Math.min(2, devicePixelRatio || 1)
        const r = Math.min(w, h) / 2 - 2
        proj.translate([w / 2, h / 2]).scale(r).rotate([rotate[0], rotate[1], 0]).clipAngle(90)
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
        ctx.clearRect(0, 0, w, h)
        ctx.beginPath()
        path({ type: 'Sphere' })
        ctx.fillStyle = colors.water
        ctx.fill()
        ctx.beginPath()
        path(grid)
        ctx.strokeStyle = colors.grid
        ctx.lineWidth = 0.7
        ctx.stroke()
        ctx.beginPath()
        for (const f of land) path(f)
        ctx.fillStyle = colors.land
        ctx.fill()
        ctx.strokeStyle = colors.border
        ctx.lineWidth = 0.6
        ctx.stroke()
        // Arcs: the line, then a short light running along it (only where it faces us).
        const t = (performance.now() - t0) / 1000
        const centre: [number, number] = [-rotate[0], -rotate[1]]
        arcLines.forEach((a, i) => {
          ctx.beginPath()
          path(a.line)
          ctx.strokeStyle = colors.arc
          ctx.globalAlpha = 0.45
          ctx.lineWidth = 1.4
          ctx.stroke()
          ctx.globalAlpha = 1
          const k = ((t * 0.35 + i * 0.29) % 1.3)
          if (k > 1) return
          const seg = { type: 'LineString' as const, coordinates: Array.from({ length: 6 }, (_, j) => a.at(Math.max(0, k - 0.12 + (j / 5) * 0.12))) }
          ctx.beginPath()
          path(seg)
          ctx.strokeStyle = colors.light
          ctx.lineWidth = 2.2
          ctx.lineCap = 'round'
          ctx.stroke()
        })
        // Places: a dot and a ring that breathes; hidden round the back.
        const max = Math.max(1, ...markers.map((m) => m.value ?? 1))
        markers.forEach((m, i) => {
          if (geoDistance([m.lng, m.lat], centre) > Math.PI / 2 - 0.02) return
          const xy = proj([m.lng, m.lat])
          if (!xy) return
          const size = 2.5 + ((m.value ?? max) / max) * 3
          const pulse = (t * 0.8 + i * 0.17) % 1
          ctx.beginPath()
          ctx.arc(xy[0], xy[1], size + pulse * 10, 0, Math.PI * 2)
          ctx.strokeStyle = colors.ring
          ctx.globalAlpha = (1 - pulse) * 0.6
          ctx.lineWidth = 1.2
          ctx.stroke()
          ctx.globalAlpha = 1
          ctx.beginPath()
          ctx.arc(xy[0], xy[1], i === active || m.id === selected ? size + 2 : size, 0, Math.PI * 2)
          ctx.fillStyle = colors.dot
          ctx.fill()
          ctx.lineWidth = 1.5
          ctx.strokeStyle = colors.border
          ctx.stroke()
        })
        ctx.beginPath()
        path({ type: 'Sphere' })
        ctx.strokeStyle = colors.rim
        ctx.lineWidth = 1
        ctx.stroke()
      }

      const resize = (cw: number, ch: number) => {
        w = cw
        h = ch
        const dpr = Math.min(2, devicePixelRatio || 1)
        canvas.width = Math.round(w * dpr)
        canvas.height = Math.round(h * dpr)
        draw()
      }
      readColors()
      stops.push(watchSize(plot, resize))
      stops.push(watchTheme(() => requestAnimationFrame(() => {
        readColors()
        draw()
      })))

      // The loop: the slow turn, the coast after a fling, and the lights on the arcs.
      let vx = 0
      let vy = 0
      let last = performance.now()
      let raf = 0
      let visible = true
      const io = new IntersectionObserver((e) => {
        visible = e.some((x) => x.isIntersecting)
        if (visible && !raf) raf = requestAnimationFrame(loop)
      })
      io.observe(plot)
      const loop = (now: number) => {
        raf = 0
        const dt = Math.min(0.05, (now - last) / 1000)
        last = now
        if (!dragging && !turning) {
          if (Math.abs(vx) > 0.01 || Math.abs(vy) > 0.01) {
            rotate = [rotate[0] + vx, Math.max(-80, Math.min(80, rotate[1] + vy))]
            vx *= 0.94
            vy *= 0.94
          } else if (!opts.still && !reducedMotion()) rotate = [rotate[0] + (opts.speed ?? 6) * dt, rotate[1]]
        }
        draw()
        if (visible) raf = requestAnimationFrame(loop)
      }
      raf = requestAnimationFrame(loop)
      stops.push(() => {
        cancelAnimationFrame(raf)
        io.disconnect()
      })

      // Pointing: the nearest place in front within 12px.
      const hit = (cx: number, cy: number) => {
        const r = plot.getBoundingClientRect()
        const x = cx - r.left
        const y = cy - r.top
        const centre: [number, number] = [-rotate[0], -rotate[1]]
        let best = -1
        let bestD = 12
        markers.forEach((m, i) => {
          if (geoDistance([m.lng, m.lat], centre) > Math.PI / 2) return
          const xy = proj([m.lng, m.lat])
          if (!xy) return
          const d = Math.hypot(xy[0] - x, xy[1] - y)
          if (d < bestD) {
            bestD = d
            best = i
          }
        })
        return best
      }
      const point = (i: number) => {
        const m = markers[i]
        const xy = m ? proj([m.lng, m.lat]) : null
        tipAt = xy ? { x: `${(xy[0] / w) * 100}%`, y: `${(xy[1] / h) * 100}%` } : null
        if (i !== active) {
          active = i
          refresh()
        }
      }
      const move = (e: PointerEvent) => {
        if (dragging) return
        const i = hit(e.clientX, e.clientY)
        plot.style.cursor = i >= 0 ? 'pointer' : ''
        if (i !== active) point(i)
      }
      const leave = () => point(-1)
      const down = (e: PointerEvent) => {
        if (e.button !== 0) return
        const i = hit(e.clientX, e.clientY)
        turning?.pause()
        turning = null
        vx = vy = 0
        e.preventDefault()
        plot.focus({ preventScroll: true })
        const r0 = rotate
        const r = Math.min(w, h) / 2
        const tx = createVelocityTracker()
        const ty = createVelocityTracker()
        let moved = false
        stops.push(bindDrag(plot, e, {
          onMove: (m) => {
            const dx = m.x - e.clientX
            const dy = m.y - e.clientY
            if (!moved && Math.hypot(dx, dy) < 4) return
            if (!moved) {
              moved = true
              dragging = true
              point(-1)
              refresh()
            }
            // About one radius of drag turns the globe by 57°.
            const k = 57 / r
            rotate = [r0[0] + dx * k, Math.max(-80, Math.min(80, r0[1] - dy * k))]
            tx.add(m.event.timeStamp, rotate[0])
            ty.add(m.event.timeStamp, rotate[1])
          },
          onEnd: (end) => {
            if (!moved) {
              if (i >= 0) api.focus(markers[i].id)
              return
            }
            dragging = false
            refresh()
            if (reducedMotion()) return
            vx = tx.velocity(end.timeStamp) * 16
            vy = ty.velocity(end.timeStamp) * 16
          },
        }))
      }
      const key = (e: KeyboardEvent) => {
        const step = e.shiftKey ? 30 : 10
        if (e.key === 'ArrowLeft') rotate = [rotate[0] + step, rotate[1]]
        else if (e.key === 'ArrowRight') rotate = [rotate[0] - step, rotate[1]]
        else if (e.key === 'ArrowUp') rotate = [rotate[0], Math.max(-80, rotate[1] - step)]
        else if (e.key === 'ArrowDown') rotate = [rotate[0], Math.min(80, rotate[1] + step)]
        else return
        e.preventDefault()
        draw()
      }
      plot.addEventListener('pointermove', move)
      plot.addEventListener('pointerleave', leave)
      plot.addEventListener('pointerdown', down)
      plot.addEventListener('keydown', key)
      const quiet = speakTips(plot)
      stops.push(() => {
        plot.removeEventListener('pointermove', move)
        plot.removeEventListener('pointerleave', leave)
        plot.removeEventListener('pointerdown', down)
        plot.removeEventListener('keydown', key)
        quiet()
      })
      api.setArcs = (v: GlobeArc[] | undefined) => {
        arcs = v ?? []
        arcLines = lines()
      }
      api.setMarkers = (v: MapPoint[] | undefined) => {
        markers = v ?? []
        arcLines = lines()
        active = -1
        refresh()
      }
      t0 = performance.now()
      if (opts.selected) api.focus(opts.selected, true)
    },
    /** Turns the globe to face the place with this id, and selects it. */
    focus(id: string, quiet = false) {
      const m = markers.find((x) => x.id === id)
      if (!m) return
      selected = id
      refresh()
      if (!quiet) opts.onSelect?.({ id })
      // The short way round.
      let lng = -m.lng
      while (lng - rotate[0] > 180) lng -= 360
      while (lng - rotate[0] < -180) lng += 360
      const to: [number, number] = [lng, Math.max(-60, Math.min(60, -m.lat))]
      turning?.pause()
      if (reducedMotion()) {
        rotate = to
        draw()
        return
      }
      const o = { a: rotate[0], b: rotate[1] }
      turning = animate(o, {
        a: to[0],
        b: to[1],
        duration: 900,
        ease: 'inOutCubic',
        onUpdate: () => {
          rotate = [o.a, o.b]
        },
        onComplete: () => {
          turning = null
        },
      })
    },
    setGeo(v: GeoInput) {
      if (v === geo) return
      geo = v
      land = features(geo, object)
      draw()
    },
    setMarkers(v: MapPoint[] | undefined) {
      markers = v ?? []
      refresh()
    },
    setArcs(v: GlobeArc[] | undefined) {
      arcs = v ?? []
    },
    setObject(v: string | undefined) {
      if (v === object) return
      object = v
      land = features(geo, object)
      draw()
    },
    setSelected(v: string | undefined) {
      if (!v) {
        selected = ''
        refresh()
      } else if (v !== selected) api.focus(v, true)
    },
    setList(v: boolean | undefined) {
      opts = { ...opts, list: v }
      refresh()
    },
    setStill(v: boolean | undefined) {
      opts = { ...opts, still: v }
    },
    setSpeed(v: number | undefined) {
      opts = { ...opts, speed: v }
    },
    setFormat(v: Intl.NumberFormatOptions | undefined) {
      fmt = formatter(v)
      refresh()
    },
    setOptions(v: Partial<Options>) {
      opts = { ...opts, ...v }
    },
    destroy() {
      turning?.pause()
      stops.forEach((f) => f())
      stops = []
    },
  }
  return api
}
