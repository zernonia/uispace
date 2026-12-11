// A blossom colour picker: vivid petals in an outer ring and soft ones inside, opening like a
// flower; pick one and the centre and the rim take its colour. The arc beside the flower shades
// it from near white (top) to near black (bottom). Petals are a radio group (arrow keys move
// around the flower); the arc is a slider.
import { bindDrag } from '@ui-sdk/core'
import { animate } from 'animejs'
import { define } from '../define'

type Options = {
  /** Hues (0–360) of the vivid outer petals, clockwise from the top. */
  hues?: number[]
  /** Hues of the soft inner petals. */
  pastels?: number[]
  /** The picked petal: outer petals first, then inner ones. */
  selected?: number
  /** 0 = lightest, 50 = the petal's own colour, 100 = darkest. */
  shade?: number
  /** Start (or put) the petals folded into the centre. Pressing the centre toggles it. A
   *  `closed` flag rather than `open`, because Vue turns a missing boolean prop into false. */
  closed?: boolean
  onOpenChange?: (e: { open: boolean }) => void
  onChange?: (e: { color: string; hex: string; index: number; shade: number }) => void
}

export const BLOSSOM_HUES = [350, 22, 40, 58, 78, 98, 140, 170, 232, 262, 285, 315]
export const BLOSSOM_PASTELS = [65, 100, 155, 250, 305, 10]

// The arc runs over this many degrees, centred on 3 o'clock.
const SPAN = 110
const clamp = (v: number, a = 0, b = 100) => Math.max(a, Math.min(b, v))

/** oklch → #rrggbb (gamut-clipped). */
export function oklchToHex(l: number, c: number, h: number) {
  const r = (h * Math.PI) / 180
  const a = c * Math.cos(r), b = c * Math.sin(r)
  const l_ = (l + 0.3963377774 * a + 0.2158037573 * b) ** 3
  const m_ = (l - 0.1055613458 * a - 0.0638541728 * b) ** 3
  const s_ = (l - 0.0894841775 * a - 1.291485548 * b) ** 3
  const lin = [
    4.0767416621 * l_ - 3.3077115913 * m_ + 0.2309699292 * s_,
    -1.2684380046 * l_ + 2.6097574011 * m_ - 0.3413193965 * s_,
    -0.0041960863 * l_ - 0.7034186147 * m_ + 1.707614701 * s_,
  ]
  return '#' + lin.map((v) => {
    const x = clamp(v, 0, 1)
    const g = x <= 0.0031308 ? 12.92 * x : 1.055 * x ** (1 / 2.4) - 0.055
    return Math.round(g * 255).toString(16).padStart(2, '0')
  }).join('')
}

const NAMES: [number, string][] = [[15, 'rose'], [35, 'coral'], [50, 'orange'], [70, 'amber'], [90, 'yellow'], [120, 'lime'], [155, 'green'], [190, 'teal'], [240, 'sky'], [270, 'blue'], [295, 'violet'], [330, 'purple'], [361, 'rose']]
const hueName = (h: number) => NAMES.find(([to]) => ((h % 360) + 360) % 360 < to)![1]

export function createBlossomPicker(options: Options) {
  let root: HTMLElement | undefined
  type Local = { selected: number | null; shade: number | null; focus: number; open: boolean | null }
  const base = (p: Options) => {
    const hues = p.hues?.length ? p.hues : BLOSSOM_HUES
    const pastels = p.pastels ?? BLOSSOM_PASTELS
    return [
      ...hues.map((h, i) => ({ ring: 'outer', h, l: 0.68, c: 0.16, a: (360 / hues.length) * i, name: hueName(h) })),
      ...pastels.map((h, i) => ({ ring: 'inner', h, l: 0.92, c: 0.055, a: (360 / Math.max(1, pastels.length)) * i + 15, name: `soft ${hueName(h)}` })),
    ]
  }
  // The shade moves the petal's colour toward white (below 50) or black (above 50).
  const shaded = (x: { l: number; c: number; h: number }, t: number) => {
    const k = Math.abs(t - 50) / 50
    const l = t < 50 ? x.l + (0.97 - x.l) * k : x.l + (0.16 - x.l) * k
    const c = x.c * (1 - k * (t < 50 ? 0.9 : 0.4))
    return { l, c, h: x.h }
  }
  const css = (x: { l: number; c: number; h: number }) => `oklch(${x.l.toFixed(3)} ${x.c.toFixed(3)} ${x.h})`

  // Opening: inner ring first, then the outer one, each going round. Closing: the reverse, quicker.
  const delays = (ring: string, i: number, all: { ring: string }[]) => {
    const outer = all.filter((x) => x.ring === 'outer').length
    const inner = all.length - outer
    const k = ring === 'outer' ? i : i - outer
    return ring === 'outer'
      ? { din: `${140 + k * 35}ms`, dout: `${(outer - 1 - k) * 18}ms` }
      : { din: `${k * 40}ms`, dout: `${160 + (inner - 1 - k) * 22}ms` }
  }
  const view = (p: Options, l: Local) => {
    const all = base(p)
    const selected = clamp(Math.round(l.selected ?? p.selected ?? 0), 0, all.length - 1)
    const shade = clamp(Math.round(l.shade ?? p.shade ?? 50))
    const pick = all[selected]
    const final = shaded(pick, shade)
    const focus = l.focus >= 0 ? l.focus : selected
    const open = l.open ?? !p.closed
    const deg = (shade / 100) * SPAN - SPAN / 2 // 0 = 3 o'clock, negative = up
    return {
      petals: all.map((x, i) => ({ id: `${x.ring}${i}`, i, ring: x.ring, ...delays(x.ring, i, all), angle: `${x.a}deg`, color: css(x), on: i === selected, tab: open && i === focus ? 0 : -1, label: x.name })),
      color: css(final),
      hex: oklchToHex(final.l, final.c, final.h),
      base: css(pick),
      light: css(shaded(pick, 0)),
      dark: css(shaded(pick, 100)),
      shade,
      selected,
      open,
      toggleLabel: open ? `Close the colours (${pick.name})` : `Open the colours (${pick.name})`,
      name: pick.name,
      thumb: `${deg}deg`,
      shadeText: shade === 50 ? 'Pure' : shade < 50 ? `${50 - shade} lighter` : `${shade - 50} darker`,
    }
  }

  const api = define(options, {
    props: ['hues', 'pastels', 'selected', 'shade', 'closed'],
    local: { selected: null, shade: null, focus: -1, open: null } as Local,
    view,
    actions: (ctx) => {
      const emit = () => {
        const v = view(ctx.props(), ctx.local())
        ctx.emit('change', { color: v.color, hex: v.hex, index: v.selected, shade: v.shade })
      }
      const pop = () => {
        const c = root?.querySelector<HTMLElement>('[data-slot=blossom-picker-center]')
        if (c && !matchMedia('(prefers-reduced-motion: reduce)').matches) animate(c, { scale: [0.72, 1], duration: 520, ease: 'outBack(2.2)' })
      }
      return {
        /** Pick a petal by index (outer petals first). */
        pick(i: number) {
          if (i === view(ctx.props(), ctx.local()).selected) return pop()
          ctx.update({ selected: i, focus: i })
          pop()
          emit()
        },
        /** Set the shade, 0–100. */
        shadeTo(t: number) {
          const shade = clamp(Math.round(t))
          if (shade === view(ctx.props(), ctx.local()).shade) return
          ctx.update({ shade })
          emit()
        },
        /** Move the focus around the petals, picking as it goes (radio group). */
        step(d: number) {
          const v = view(ctx.props(), ctx.local())
          const n = v.petals.length
          const next = (v.selected + d + n) % n
          ctx.update({ selected: next, focus: next })
          pop()
          emit()
          requestAnimationFrame(() => root?.querySelectorAll<HTMLElement>('[data-slot=blossom-picker-petal]')[next]?.focus())
        },
        /** Fold the petals into the centre, or open them again. */
        toggle(open?: boolean) {
          const was = view(ctx.props(), ctx.local()).open
          const next = open ?? !was
          if (next === was) return
          ctx.update({ open: next, focus: -1 })
          ctx.emit('openChange', { open: next })
        },
        /** A new `selected`, `shade` or `open` from outside: show it without an event. */
        sync(next: Partial<Pick<Local, 'selected' | 'shade' | 'open'>>) {
          ctx.update(next)
        },
      }
    },
    mount(el, ctx, actions) {
      root = el
      if (!el) return
      const flower = el.querySelector<HTMLElement>('[data-slot=blossom-picker-flower]')!
      const arc = el.querySelector<HTMLElement>('[data-slot=blossom-picker-arc]')!
      const thumb = el.querySelector<HTMLElement>('[data-slot=blossom-picker-thumb]')!
      // The petals' bloom and fold are CSS transitions (with @starting-style for the first
      // bloom), staggered by the delays the view gives each petal; that way no framework's
      // re-render can reset them mid-flight.
      if (!matchMedia('(prefers-reduced-motion: reduce)').matches) animate(arc, { opacity: [0, 1], duration: 400, delay: 450, ease: 'outQuad' })
      // The arc: the angle of the pointer around the flower's centre is the shade.
      const polar = (x: number, y: number) => {
        const r = flower.getBoundingClientRect()
        const dx = x - (r.left + r.width / 2), dy = y - (r.top + r.height / 2)
        return { deg: (Math.atan2(dy, dx) * 180) / Math.PI, dist: Math.hypot(dx, dy), ring: arc.offsetWidth / 2 }
      }
      const shadeAt = (x: number, y: number) => ((polar(x, y).deg + SPAN / 2) / SPAN) * 100
      let stop: (() => void) | undefined
      // The arc's box covers the flower, so a press counts only on the arc's band.
      const onDown = (e: PointerEvent) => {
        if (e.button !== 0) return
        const at = polar(e.clientX, e.clientY)
        if (e.target !== thumb && (Math.abs(at.dist - at.ring) > 18 || Math.abs(at.deg) > SPAN / 2 + 6)) return
        e.preventDefault()
        thumb.focus({ preventScroll: true })
        actions.shadeTo(shadeAt(e.clientX, e.clientY))
        el.setAttribute('data-shading', '')
        stop = bindDrag(el, e, {
          threshold: 0,
          onMove: (m) => actions.shadeTo(shadeAt(m.x, m.y)),
          onEnd: () => el.removeAttribute('data-shading'),
        })
      }
      const onThumbKey = (e: KeyboardEvent) => {
        const d: Record<string, number> = { ArrowUp: -2, ArrowLeft: -2, ArrowDown: 2, ArrowRight: 2, PageUp: -10, PageDown: 10, Home: -100, End: 100 }
        if (!(e.key in d)) return
        e.preventDefault()
        actions.shadeTo(view(ctx.props(), ctx.local()).shade + d[e.key])
      }
      const onPetalKey = (e: KeyboardEvent) => {
        const d: Record<string, number> = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }
        if (!(e.key in d)) return
        e.preventDefault()
        actions.step(d[e.key])
      }
      el.addEventListener('pointerdown', onDown)
      thumb.addEventListener('keydown', onThumbKey)
      flower.addEventListener('keydown', onPetalKey)
      return () => {
        stop?.()
        el.removeEventListener('pointerdown', onDown)
        thumb.removeEventListener('keydown', onThumbKey)
        flower.removeEventListener('keydown', onPetalKey)
        root = undefined
      }
    },
  })
  // Adapters may hand the same prop again on re-render; only a different one moves the pick.
  const { setSelected, setShade, setClosed } = api
  let given = { selected: options.selected, shade: options.shade, closed: options.closed }
  return {
    ...api,
    setSelected(v: number | undefined) { if (v === given.selected) return; given = { ...given, selected: v }; setSelected(v); api.sync({ selected: v ?? null }) },
    setShade(v: number | undefined) { if (v === given.shade) return; given = { ...given, shade: v }; setShade(v); api.sync({ shade: v ?? null }) },
    setClosed(v: boolean | undefined) { if (v === given.closed) return; given = { ...given, closed: v }; setClosed(v); api.sync({ open: v == null ? null : !v }) },
  }
}
