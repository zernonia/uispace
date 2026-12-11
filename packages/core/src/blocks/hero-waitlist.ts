// A waitlist hero: an email field that shakes when the address is wrong and, when it is right,
// turns into your place in the queue, counted up, with the people ahead of you as avatars.
import { animate } from 'animejs'
import { define } from '../define'

type Options = { heading: string; subheading?: string; badge?: string; count?: number; avatars?: string[]; button?: string; onJoin?: (e: { email: string; position: number }) => void }
const valid = (v: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim())
const reduced = () => typeof matchMedia !== 'undefined' && matchMedia('(prefers-reduced-motion: reduce)').matches

export function createHeroWaitlist(options: Options) {
  return define(options, {
    props: ['heading', 'subheading', 'badge', 'count', 'avatars', 'button'],
    defaults: { subheading: '', badge: '', count: 2400, avatars: [], button: 'Join the waitlist' },
    local: { error: '', joined: false, email: '', position: 0 },
    reveal: 0.2,
    view: (p, l) => {
      const count = (p.count ?? 0) + (l.joined ? 1 : 0)
      return {
        heading: p.heading ?? '', subheading: p.subheading ?? '', badge: p.badge ?? '', button: p.button ?? '',
        // An avatar is initials, or a photo's URL.
        avatars: (p.avatars ?? []).slice(0, 5).map((a, i) => { const img = /^(https?:)?\/\//.test(a) || a.startsWith('/') ? a : ''; return { id: `${i}${a}`, text: img ? '' : a, img, i, hue: (i * 67 + 20) % 360 } }),
        people: `${new Intl.NumberFormat('en').format(count)} people already joined`,
        error: l.error, joined: l.joined, email: l.email, position: `#${new Intl.NumberFormat('en').format(l.position)}`, rawPosition: l.position,
      }
    },
    actions: (ctx) => ({
      reset() {
        ctx.update({ joined: false, email: '', error: '' })
      },
    }),
    mount(el, ctx) {
      if (!el) return
      const submit = (e: Event) => {
        e.preventDefault()
        const input = el.querySelector<HTMLInputElement>('input[type="email"]')
        const email = (input?.value ?? '').trim()
        if (!valid(email)) {
          ctx.update({ error: email ? 'That doesn’t look like an email address.' : 'Enter your email to join.' })
          const form = el.querySelector<HTMLElement>('form')
          if (form && !reduced()) animate(form, { translateX: [0, -8, 8, -5, 5, 0], duration: 420, ease: 'outQuad' })
          input?.focus()
          return
        }
        const position = (ctx.props().count ?? 0) + 1
        ctx.update({ error: '', joined: true, email, position })
        ctx.emit('join', { email, position })
        // Count the place in the queue up from a little below.
        requestAnimationFrame(() => {
          const out = el.querySelector<HTMLElement>('[data-slot="hero-waitlist-place"] b')
          if (!out || reduced()) return
          const n = { v: Math.max(1, position - 180) }
          animate(n, { v: position, duration: 1100, ease: 'outExpo', onUpdate: () => { out.textContent = `#${new Intl.NumberFormat('en').format(Math.round(n.v))}` } })
        })
      }
      const input = () => ctx.local().error && ctx.update({ error: '' })
      el.addEventListener('submit', submit)
      el.addEventListener('input', input)
      return () => {
        el.removeEventListener('submit', submit)
        el.removeEventListener('input', input)
      }
    },
  })
}
