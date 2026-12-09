// Live cursors: teammates' pointers drift over a shared canvas with their names, gliding on
// springs to wherever they look next; yours gets a label too when you move in.
import { animate } from 'animejs'
import { define } from '../define'

export interface Peer { id: string; name: string; hue: number }
type Options = { peers: Peer[]; you?: string }

export function createLiveCursors(options: Options) {
  return define(options, {
    props: ['peers', 'you'],
    defaults: { you: 'You' },
    local: { me: false },
    view: (p, l) => ({ peers: (p.peers ?? []).map((x, i) => ({ ...x, i, hue: `${x.hue}` })), you: p.you ?? 'You', me: l.me }),
    actions: ({ update }) => ({
      setMe(me: boolean) { update({ me }) },
    }),
    mount(el, ctx, actions) {
      if (!el) return
      const area = el.querySelector<HTMLElement>('[data-slot=live-cursors-area]') ?? el
      const mine = el.querySelector<HTMLElement>('[data-slot=live-cursors-you]')
      const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches
      const timers: ReturnType<typeof setTimeout>[] = []
      let alive = true
      const wander = (c: HTMLElement, k: number) => {
        if (!alive) return
        const w = area.clientWidth, h = area.clientHeight
        const x = 20 + Math.random() * Math.max(10, w - 120), y = 16 + Math.random() * Math.max(10, h - 50)
        if (reduced) { c.style.transform = `translate(${x}px, ${y}px)`; return }
        animate(c, { x, y, duration: 900 + Math.random() * 900, ease: 'outElastic(1, .9)' })
        timers.push(setTimeout(() => wander(c, k), 1300 + Math.random() * 1800 + k * 120))
      }
      const start = () => el.querySelectorAll<HTMLElement>('[data-slot=live-cursors-peer]').forEach((c, k) => { c.style.transform = `translate(${40 + k * 60}px, ${30 + k * 40}px)`; timers.push(setTimeout(() => wander(c, k), 300 + k * 250)) })
      start()
      const move = (e: PointerEvent) => {
        const r = area.getBoundingClientRect()
        if (mine) mine.style.transform = `translate(${e.clientX - r.left}px, ${e.clientY - r.top}px)`
        if (!ctx.local().me) actions.setMe(true)
      }
      const leave = () => actions.setMe(false)
      area.addEventListener('pointermove', move)
      area.addEventListener('pointerleave', leave)
      return () => { alive = false; timers.forEach(clearTimeout); area.removeEventListener('pointermove', move); area.removeEventListener('pointerleave', leave) }
    },
  })
}
