// Image zoom: hover an image and a round lens magnifies what is under the pointer; the
// wheel changes the zoom. On touch, press and hold to show the lens.
import { store } from '../store'
import { follow } from '../follow'

export function createImageZoom(options: { src: string; alt?: string; zoom?: number }) {
  let zoom = options.zoom ?? 2.5
  let root: HTMLElement | undefined
  let lens: HTMLElement | null = null
  const s = store({ src: options.src ?? '', alt: options.alt ?? '', active: false, zoom })
  const target = { x: 0, y: 0 }
  let mover: ReturnType<typeof follow<'x' | 'y'>> | undefined
  const paint = (x: number, y: number) => {
    if (!root || !lens) return
    const img = root.querySelector('img')
    if (!img) return
    const w = img.clientWidth
    const h = img.clientHeight
    lens.style.backgroundImage = `url("${s.getState().src}")`
    lens.style.transform = `translate(${x - lens.offsetWidth / 2}px, ${y - lens.offsetHeight / 2}px)`
    lens.style.backgroundSize = `${w * zoom}px ${h * zoom}px`
    lens.style.backgroundPosition = `${-(x * zoom - lens.offsetWidth / 2)}px ${-(y * zoom - lens.offsetHeight / 2)}px`
  }
  const point = (e: PointerEvent) => {
    const r = root!.getBoundingClientRect()
    target.x = Math.max(0, Math.min(r.width, e.clientX - r.left))
    target.y = Math.max(0, Math.min(r.height, e.clientY - r.top))
  }
  const onEnter = (e: PointerEvent) => {
    if (e.pointerType === 'touch') return
    point(e)
    s.set({ active: true })
    requestAnimationFrame(() => {
      lens = root!.querySelector('[data-slot="image-zoom-lens"]')
      mover?.snap({ x: target.x, y: target.y })
    })
  }
  const onMove = (e: PointerEvent) => {
    point(e)
    mover?.set({ x: target.x, y: target.y })
  }
  const onLeave = () => s.set({ active: false })
  const onWheel = (e: WheelEvent) => {
    if (!s.getState().active) return
    e.preventDefault()
    zoom = Math.max(1.5, Math.min(6, zoom * (e.deltaY < 0 ? 1.12 : 0.9)))
    s.set({ zoom: Math.round(zoom * 10) / 10 })
    paint(target.x, target.y)
  }
  let press = 0
  const onDown = (e: PointerEvent) => {
    if (e.pointerType !== 'touch') return
    point(e)
    press = window.setTimeout(() => onEnter({ ...e, pointerType: 'mouse' } as PointerEvent), 250)
  }
  const onUp = () => {
    clearTimeout(press)
    if (s.getState().active) onLeave()
  }
  return {
    ...s,
    mount(el?: HTMLElement) {
      root = el
      if (!el) return
      mover = follow({ x: 0, y: 0 }, (v) => paint(v.x, v.y), 45)
      el.addEventListener('pointerenter', onEnter)
      el.addEventListener('pointermove', onMove)
      el.addEventListener('pointerleave', onLeave)
      el.addEventListener('pointerdown', onDown)
      el.addEventListener('pointerup', onUp)
      el.addEventListener('wheel', onWheel, { passive: false })
    },
    setSrc(next: string) {
      s.set({ src: next ?? '' })
    },
    setAlt(next: string | undefined) {
      s.set({ alt: next ?? '' })
    },
    setZoom(next: number | undefined) {
      zoom = next ?? 2.5
      s.set({ zoom })
    },
    destroy() {
      mover?.stop()
      clearTimeout(press)
      root?.removeEventListener('pointerenter', onEnter)
      root?.removeEventListener('pointermove', onMove)
      root?.removeEventListener('pointerleave', onLeave)
      root?.removeEventListener('pointerdown', onDown)
      root?.removeEventListener('pointerup', onUp)
      root?.removeEventListener('wheel', onWheel)
    },
  }
}
