// Credit card: a card preview that tilts toward the pointer with a moving sheen, shows the
// brand from the number, and flips to the back to show the security code.
import { store } from '../store'
import { follow } from '../follow'

const brand = (n: string) => (/^4/.test(n) ? 'visa' : /^(5[1-5]|2[2-7])/.test(n) ? 'mastercard' : /^3[47]/.test(n) ? 'amex' : 'card')
const group = (n: string) => {
  const digits = n.replace(/\D/g, '').padEnd(16, '•').slice(0, 19)
  return digits.replace(/(.{4})(?=.)/g, '$1 ')
}

export function createCreditCard(options: { number?: string; name?: string; expiry?: string; cvc?: string; flipped?: boolean }) {
  let root: HTMLElement | undefined
  let tilt: ReturnType<typeof follow<'x' | 'y' | 'g'>> | undefined
  const build = (o: typeof options) => ({ number: group(o.number ?? ''), name: (o.name ?? '').toUpperCase() || 'YOUR NAME', expiry: o.expiry || 'MM/YY', cvc: o.cvc || '•••', brand: brand((o.number ?? '').replace(/\D/g, '')), flipped: !!o.flipped })
  let o = { ...options }
  const s = store(build(o))
  const onMove = (e: PointerEvent) => {
    const r = root!.getBoundingClientRect()
    const x = (e.clientX - r.left) / r.width - 0.5
    const y = (e.clientY - r.top) / r.height - 0.5
    tilt?.set({ x, y, g: 1 })
  }
  const onLeave = () => tilt?.set({ x: 0, y: 0, g: 0 })
  const set = (patch: Partial<typeof options>) => {
    o = { ...o, ...patch }
    s.set(build(o))
  }
  return {
    ...s,
    mount(el?: HTMLElement) {
      root = el
      if (!el) return
      tilt = follow({ x: 0, y: 0, g: 0 }, (v) => {
        el.style.setProperty('--card-rx', `${-v.y * 14}deg`)
        el.style.setProperty('--card-ry', `${v.x * 18}deg`)
        el.style.setProperty('--card-gx', `${50 + v.x * 80}%`)
        el.style.setProperty('--card-gy', `${50 + v.y * 80}%`)
        el.style.setProperty('--card-glare', String(v.g))
      }, 110)
      if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
        el.addEventListener('pointermove', onMove)
        el.addEventListener('pointerleave', onLeave)
      }
    },
    setNumber: (v: string | undefined) => set({ number: v }),
    setName: (v: string | undefined) => set({ name: v }),
    setExpiry: (v: string | undefined) => set({ expiry: v }),
    setCvc: (v: string | undefined) => set({ cvc: v }),
    setFlipped: (v: boolean | undefined) => set({ flipped: !!v }),
    flip() {
      set({ flipped: !o.flipped })
    },
    destroy() {
      tilt?.stop()
      root?.removeEventListener('pointermove', onMove)
      root?.removeEventListener('pointerleave', onLeave)
    },
  }
}
