// Image cropper, after react-easy-crop: the crop frame stays put in the middle and the image
// moves under it. Drag to place it, zoom with the wheel, a pinch or the slider, rotate in
// quarter turns, and pick an aspect. The image always covers the frame (it can't be dragged off
// it), the thirds grid shows while you move it, and every change reports the crop in the
// image's own pixels and as percentages.
import { bindDrag } from '@ui-sdk/core'
import { animate } from 'animejs'
import { store } from '../store'
import { reducedMotion } from './chart-kit'

export interface CropArea { x: number; y: number; width: number; height: number }
export interface CropAspect { label: string; value: number }
type Options = {
  image: string
  alt?: string
  /** Width over height of the frame. Default 1. */
  aspect?: number
  /** Aspects to choose from, shown as a row of buttons. */
  aspects?: CropAspect[]
  /** `round` for an avatar. */
  shape?: 'rect' | 'round'
  maxZoom?: number
  onCropChange?: (e: { pixels: CropArea; percent: CropArea; zoom: number; rotation: number }) => void
}

export function createPhotoCropper(options: Options) {
  let opts = options
  let natural = { w: 0, h: 0 }
  let box = { w: 0, h: 0 }
  let zoom = 1
  let rotation = 0
  let x = 0 // the image centre's offset from the frame centre, in px on screen
  let y = 0
  let moving = false
  let glide: { pause(): unknown } | undefined
  let stops: (() => void)[] = []
  const aspect = () => opts.aspect ?? 1
  const maxZoom = () => opts.maxZoom ?? 4

  /** The crop frame: as large as fits the box with a margin, at the aspect. */
  const frame = () => {
    const w = Math.min(box.w * 0.86, box.h * 0.86 * aspect())
    return { w, h: w / aspect() }
  }
  const turned = () => rotation % 180 !== 0
  /** The image's size on screen, before zoom: just covering the frame. */
  const base = () => {
    const f = frame()
    const iw = turned() ? natural.h : natural.w
    const ih = turned() ? natural.w : natural.h
    const k = iw && ih ? Math.max(f.w / iw, f.h / ih) : 1
    return { k, w: iw * k, h: ih * k }
  }
  const limit = (nx: number, ny: number, z = zoom) => {
    const f = frame()
    const b = base()
    const mx = Math.max(0, (b.w * z - f.w) / 2)
    const my = Math.max(0, (b.h * z - f.h) / 2)
    return { x: Math.max(-mx, Math.min(mx, nx)), y: Math.max(-my, Math.min(my, ny)) }
  }
  const area = () => {
    const f = frame()
    const b = base()
    const k = b.k * zoom // screen px per image px
    const iw = turned() ? natural.h : natural.w
    const ih = turned() ? natural.w : natural.h
    const px = { x: Math.round(iw / 2 - x / k - f.w / 2 / k), y: Math.round(ih / 2 - y / k - f.h / 2 / k), width: Math.round(f.w / k), height: Math.round(f.h / k) }
    const pc = { x: (px.x / (iw || 1)) * 100, y: (px.y / (ih || 1)) * 100, width: (px.width / (iw || 1)) * 100, height: (px.height / (ih || 1)) * 100 }
    return { px, pc }
  }

  const build = () => {
    const f = frame()
    const b = base()
    const a = area()
    // The image keeps its own pixel size in layout and is scaled down with a transform, so it
    // stays sharp when zoomed and isn't flagged as oversized.
    return {
      image: opts.image,
      alt: opts.alt ?? '',
      ready: !!natural.w,
      frame: { w: `${f.w}px`, h: `${f.h}px` },
      // Its own size until it is measured, not none.
      media: { w: natural.w ? `${natural.w}px` : 'auto', h: natural.h ? `${natural.h}px` : 'auto', x: `${x}px`, y: `${y}px`, zoom: String(zoom), scale: String(b.k * zoom), rotate: `${rotation}deg` },
      zoom,
      zoomText: `${zoom.toFixed(1)}×`,
      zoomMin: '1',
      zoomMax: String(maxZoom()),
      rotation,
      moving,
      round: opts.shape === 'round',
      aspects: (opts.aspects ?? []).map((v) => ({ id: v.label, label: v.label, value: v.value, on: Math.abs(v.value - aspect()) < 1e-3 })),
      size: natural.w ? `${a.px.width} × ${a.px.height}` : '',
    }
  }
  const s = store(build())
  const emit = () => {
    if (!natural.w) return
    const a = area()
    opts.onCropChange?.({ pixels: a.px, percent: a.pc, zoom, rotation })
  }
  let emitTimer: ReturnType<typeof setTimeout> | undefined
  const refresh = (report = true) => {
    s.set(build())
    if (report) {
      clearTimeout(emitTimer)
      emitTimer = setTimeout(emit, 60)
    }
  }
  const to = (nz: number, nx: number, ny: number, animated = false) => {
    glide?.pause()
    const z = Math.max(1, Math.min(maxZoom(), nz))
    const p = limit(nx, ny, z)
    if (!animated || reducedMotion()) {
      zoom = z
      x = p.x
      y = p.y
      refresh()
      return
    }
    const from = { zoom, x, y }
    const t = { k: 0 }
    glide = animate(t, {
      k: 1,
      duration: 420,
      ease: 'outExpo',
      onUpdate: () => {
        zoom = from.zoom + (z - from.zoom) * t.k
        x = from.x + (p.x - from.x) * t.k
        y = from.y + (p.y - from.y) * t.k
        refresh()
      },
    })
  }
  /** Zoom keeping the point under (px, py), relative to the frame centre, still. */
  const zoomAround = (nz: number, px: number, py: number) => {
    const z = Math.max(1, Math.min(maxZoom(), nz))
    const k = z / zoom
    to(z, px - (px - x) * k, py - (py - y) * k)
  }

  const api = {
    ...s,
    mount(el?: HTMLElement) {
      const stage = el?.querySelector<HTMLElement>('[data-slot="photo-cropper-stage"]')
      const img = el?.querySelector<HTMLImageElement>('[data-slot="photo-cropper-image"]')
      if (!el || !stage || !img) return
      const measure = () => {
        box = { w: stage.clientWidth, h: stage.clientHeight }
        const p = limit(x, y)
        x = p.x
        y = p.y
        refresh(false)
      }
      // A framework may set the same src again on each render, which fires load again: only a
      // new image resets the crop.
      let shown = ''
      const loaded = () => {
        if (img.currentSrc === shown && natural.w === img.naturalWidth) return
        shown = img.currentSrc
        natural = { w: img.naturalWidth, h: img.naturalHeight }
        zoom = 1
        x = 0
        y = 0
        measure()
        emit()
      }
      if (img.complete && img.naturalWidth) loaded()
      img.addEventListener('load', loaded)
      const ro = new ResizeObserver(measure)
      ro.observe(stage)
      const center = (cx: number, cy: number) => {
        const r = stage.getBoundingClientRect()
        return { x: cx - r.left - r.width / 2, y: cy - r.top - r.height / 2 }
      }
      const pointers = new Map<number, { x: number; y: number }>()
      let pinch: { d: number; z: number } | null = null
      const down = (e: PointerEvent) => {
        if (e.button !== 0) return
        e.preventDefault()
        stage.focus({ preventScroll: true })
        glide?.pause()
        pointers.set(e.pointerId, { x: e.clientX, y: e.clientY })
        if (pointers.size === 2) {
          const [a, b] = [...pointers.values()]
          pinch = { d: Math.hypot(a.x - b.x, a.y - b.y), z: zoom }
          return
        }
        const x0 = x
        const y0 = y
        moving = true
        refresh(false)
        stops.push(bindDrag(stage, e, {
          onMove: (m) => {
            pointers.set(e.pointerId, { x: m.x, y: m.y })
            if (pinch) return
            const p = limit(x0 + m.x - e.clientX, y0 + m.y - e.clientY)
            x = p.x
            y = p.y
            refresh()
          },
          onEnd: () => {
            pointers.delete(e.pointerId)
            pinch = null
            moving = false
            refresh(false)
          },
        }))
      }
      const moveAny = (e: PointerEvent) => {
        if (!pinch || !pointers.has(e.pointerId)) return
        pointers.set(e.pointerId, { x: e.clientX, y: e.clientY })
        const [a, b] = [...pointers.values()]
        const c = center((a.x + b.x) / 2, (a.y + b.y) / 2)
        zoomAround((pinch.z * Math.hypot(a.x - b.x, a.y - b.y)) / (pinch.d || 1), c.x, c.y)
      }
      const up = (e: PointerEvent) => pointers.delete(e.pointerId)
      let wheelEnd: ReturnType<typeof setTimeout> | undefined
      const wheel = (e: WheelEvent) => {
        e.preventDefault()
        const c = center(e.clientX, e.clientY)
        moving = true
        zoomAround(zoom * Math.exp(-e.deltaY * (e.ctrlKey ? 0.01 : 0.002)), c.x, c.y)
        clearTimeout(wheelEnd)
        wheelEnd = setTimeout(() => {
          moving = false
          refresh(false)
        }, 400)
      }
      const key = (e: KeyboardEvent) => {
        const d = e.shiftKey ? 40 : 10
        const moves: Record<string, [number, number]> = { ArrowLeft: [d, 0], ArrowRight: [-d, 0], ArrowUp: [0, d], ArrowDown: [0, -d] }
        if (moves[e.key]) to(zoom, x + moves[e.key][0], y + moves[e.key][1])
        else if (e.key === '+' || e.key === '=') to(zoom + 0.25, x, y, true)
        else if (e.key === '-') to(zoom - 0.25, x, y, true)
        else if (e.key.toLowerCase() === 'r') api.rotate(e.shiftKey ? -90 : 90)
        else return
        e.preventDefault()
      }
      const range = el.querySelector<HTMLInputElement>('[data-slot="photo-cropper-zoom"]')
      const slide = () => range && api.setZoom(range.value)
      range?.addEventListener('input', slide)
      // The slider follows the zoom (set here, not bound, so frameworks don't own its value).
      const unsub = s.subscribe(() => {
        if (range && document.activeElement !== range) range.value = String(zoom)
      })
      if (range) range.value = String(zoom)
      stops.push(() => {
        range?.removeEventListener('input', slide)
        unsub()
      })
      stage.addEventListener('pointerdown', down)
      stage.addEventListener('pointermove', moveAny)
      stage.addEventListener('pointerup', up)
      stage.addEventListener('pointercancel', up)
      stage.addEventListener('wheel', wheel, { passive: false })
      stage.addEventListener('keydown', key)
      stops.push(() => {
        ro.disconnect()
        img.removeEventListener('load', loaded)
        stage.removeEventListener('pointerdown', down)
        stage.removeEventListener('pointermove', moveAny)
        stage.removeEventListener('pointerup', up)
        stage.removeEventListener('pointercancel', up)
        stage.removeEventListener('wheel', wheel)
        stage.removeEventListener('keydown', key)
      })
    },
    /** Sets the zoom (1 to maxZoom), keeping the middle of the frame still. */
    setZoom(v: number | string) {
      zoomAround(Number(v), 0, 0)
    },
    /** Turns the image by a multiple of 90°. */
    rotate(by = 90) {
      // The offset turns with the image, so the same part stays in the frame.
      const r = ((by % 360) + 360) % 360
      const [nx, ny] = r === 90 ? [-y, x] : r === 180 ? [-x, -y] : r === 270 ? [y, -x] : [x, y]
      rotation = (rotation + by + 360) % 360
      const p = limit(nx, ny)
      x = p.x
      y = p.y
      refresh()
    },
    /** Back to the whole image, unturned. */
    reset() {
      rotation = 0
      to(1, 0, 0, true)
    },
    setAspect(v: number | undefined) {
      opts = { ...opts, aspect: v }
      const p = limit(x, y)
      x = p.x
      y = p.y
      refresh()
    },
    setImage(v: string) {
      opts = { ...opts, image: v }
      natural = { w: 0, h: 0 }
      refresh(false)
    },
    setAlt(v: string | undefined) {
      opts = { ...opts, alt: v }
      refresh(false)
    },
    setAspects(v: CropAspect[] | undefined) {
      opts = { ...opts, aspects: v }
      refresh(false)
    },
    setShape(v: 'rect' | 'round' | undefined) {
      opts = { ...opts, shape: v }
      refresh(false)
    },
    setMaxZoom(v: number | undefined) {
      opts = { ...opts, maxZoom: v }
      to(zoom, x, y)
    },
    setOptions(next: Partial<Options>) {
      opts = { ...opts, ...next }
    },
    getCrop: () => area().px,
    destroy() {
      glide?.pause()
      stops.forEach((f) => f())
      stops = []
    },
  }
  return api
}
