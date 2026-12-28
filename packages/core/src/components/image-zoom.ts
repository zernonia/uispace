// Image zoom: hover an image and a round lens magnifies what is under the pointer; the
// wheel changes the zoom. A click puts the lens away, to see the whole picture, and the next
// brings it back. On touch, press and hold to show the lens.
import { store } from '../store'
import { follow } from '../follow'

export function createImageZoom(options: { src: string; alt?: string; zoom?: number }) {
  let zoom = options.zoom ?? 2.5
  let root: HTMLElement | undefined
  let lens: HTMLElement | null = null
  const s = store({ src: options.src ?? '', alt: options.alt ?? '', active: false, zoom })
  const target = { x: 0, y: 0 }
  let press = 0
  let from = { x: 0, y: 0 }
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
  const show = () => {
    s.set({ active: true })
    requestAnimationFrame(() => {
      lens = root?.querySelector('[data-slot="image-zoom-lens"]') ?? null
      mover?.snap({ x: target.x, y: target.y })
    })
  }
  const hide = () => {
    clearTimeout(press)
    if (s.getState().active) s.set({ active: false })
  }
  const onEnter = (e: PointerEvent) => {
    if (e.pointerType === 'touch') return
    point(e)
    show()
  }
  const onMove = (e: PointerEvent) => {
    // A finger that sets off before the lens is there is scrolling the page.
    if (e.pointerType === 'touch' && !s.getState().active && Math.hypot(e.clientX - from.x, e.clientY - from.y) > 10) clearTimeout(press)
    point(e)
    mover?.set({ x: target.x, y: target.y })
  }
  const onWheel = (e: WheelEvent) => {
    if (!s.getState().active) return
    e.preventDefault()
    zoom = Math.max(1.5, Math.min(6, zoom * (e.deltaY < 0 ? 1.12 : 0.9)))
    s.set({ zoom: Math.round(zoom * 10) / 10 })
    paint(target.x, target.y)
  }
  const onDown = (e: PointerEvent) => {
    if (e.pointerType !== 'touch') return
    point(e)
    from = { x: e.clientX, y: e.clientY }
    clearTimeout(press)
    press = window.setTimeout(show, 250)
  }
  const onUp = (e: PointerEvent) => {
    if (e.pointerType === 'touch') return hide()
    if (e.button !== 0) return
    point(e)
    if (s.getState().active) hide()
    else show()
  }
  // Under a finger the lens moves, not the page, and no menu opens over it.
  const onTouch = (e: TouchEvent) => { if (s.getState().active && e.cancelable) e.preventDefault() }
  const onMenu = (e: Event) => { if ((e as PointerEvent).pointerType === 'touch') e.preventDefault() }
  const LISTEN = [['pointerenter', onEnter], ['pointermove', onMove], ['pointerleave', hide], ['pointercancel', hide], ['pointerdown', onDown], ['pointerup', onUp], ['wheel', onWheel], ['touchmove', onTouch], ['contextmenu', onMenu]] as [string, EventListener][]
  return {
    ...s,
    mount(el?: HTMLElement) {
      root = el
      if (!el) return
      mover = follow({ x: 0, y: 0 }, (v) => paint(v.x, v.y), 45)
      for (const [type, on] of LISTEN) el.addEventListener(type, on, { passive: false })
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
      for (const [type, on] of LISTEN) root?.removeEventListener(type, on)
    },
  }
}
