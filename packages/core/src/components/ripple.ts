// Ripple: wrap a button; each press sends a ripple out from the point pressed. Ripples
// live in [data-slot=ripple-layer], which frameworks render empty and never touch.

export function createRipple(_options: Record<string, never> = {}) {
  let root: HTMLElement | undefined
  const onDown = (e: PointerEvent) => {
    const layer = root?.querySelector<HTMLElement>('[data-slot="ripple-layer"]')
    if (!layer || matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const r = layer.getBoundingClientRect()
    const size = Math.hypot(Math.max(e.clientX - r.left, r.right - e.clientX), Math.max(e.clientY - r.top, r.bottom - e.clientY)) * 2
    const wave = document.createElement('span')
    wave.dataset.slot = 'ripple-wave'
    wave.style.cssText = `left:${e.clientX - r.left}px;top:${e.clientY - r.top}px;width:${size}px;height:${size}px`
    layer.append(wave)
    // It fades once the press ends (or after its full spread, whichever is later).
    const born = performance.now()
    const release = () => {
      setTimeout(() => wave.setAttribute('data-leaving', ''), Math.max(0, 300 - (performance.now() - born)))
      setTimeout(() => wave.remove(), Math.max(0, 300 - (performance.now() - born)) + 500)
      removeEventListener('pointerup', release)
      removeEventListener('pointercancel', release)
    }
    addEventListener('pointerup', release)
    addEventListener('pointercancel', release)
  }
  return {
    getState: () => NONE,
    subscribe: (_listener: () => void) => () => {},
    mount(el: HTMLElement) {
      root = el
      el.addEventListener('pointerdown', onDown)
    },
    destroy: () => root?.removeEventListener('pointerdown', onDown),
  }
}
const NONE: Readonly<Record<string, never>> = /* @__PURE__ */ Object.freeze({})
