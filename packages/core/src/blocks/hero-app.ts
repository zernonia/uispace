// A hero for a phone app: store buttons on one side, and a phone whose screens slide past on their
// own (pausing under the pointer) with dots to pick one.
import { define } from '../define'

export interface PhoneScreen { id: string; title: string; stat: string; label: string; hue: number; bars?: number[] }
type Options = { heading: string; subheading?: string; screens: PhoneScreen[]; rating?: string; interval?: number; onStore?: (e: { store: 'apple' | 'google' }) => void }

export function createHeroApp(options: Options) {
  let timer: ReturnType<typeof setInterval> | undefined
  let paused = false
  return define(options, {
    props: ['heading', 'subheading', 'screens', 'rating', 'interval'],
    defaults: { subheading: '', rating: '', interval: 3200 },
    local: { index: 0 },
    reveal: 0.2,
    view: (p, l) => {
      const screens = p.screens ?? []
      const index = screens.length ? l.index % screens.length : 0
      return {
        heading: p.heading ?? '', subheading: p.subheading ?? '', rating: p.rating ?? '',
        shift: `${index * -100}%`, index,
        screens: screens.map((s, i) => ({ ...s, i, on: i === index, bars: (s.bars ?? [40, 70, 55, 90, 65, 80, 50]).map((h, j) => ({ id: `${s.id}${j}`, h: `${h}%`, j })) })),
        dots: screens.map((s, i) => ({ id: s.id, i, on: i === index, label: `Show ${s.title}` })),
      }
    },
    actions: (ctx) => ({
      show(i: number) {
        ctx.update({ index: i })
      },
      store(store: 'apple' | 'google') {
        ctx.emit('store', { store })
      },
    }),
    mount(el, ctx) {
      const tick = () => {
        if (paused || document.hidden) return
        const n = ctx.props().screens?.length ?? 0
        if (n) ctx.update({ index: (ctx.local().index + 1) % n })
      }
      if (typeof matchMedia === 'undefined' || !matchMedia('(prefers-reduced-motion: reduce)').matches) timer = setInterval(tick, ctx.props().interval ?? 3200)
      const phone = el?.querySelector('[data-slot="hero-app-phone"]')
      const enter = () => { paused = true }
      const leave = () => { paused = false }
      phone?.addEventListener('pointerenter', enter)
      phone?.addEventListener('pointerleave', leave)
      return () => {
        clearInterval(timer)
        phone?.removeEventListener('pointerenter', enter)
        phone?.removeEventListener('pointerleave', leave)
      }
    },
  })
}
