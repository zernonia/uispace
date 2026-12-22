// A footer led by a newsletter sign-up, then link columns, and a bottom row with a back-to-top
// button whose arrow lifts. The sign-up shakes on a bad address and thanks you on a good one.
import { animate } from 'animejs'
import { define } from '../define'

export interface FooterColumn { id: string; title: string; links: string[] }
type Options = { brand: string; tagline?: string; columns: FooterColumn[]; note?: string; heading?: string; text?: string; placeholder?: string; onSubscribe?: (e: { email: string }) => void; onNavigate?: (e: { label: string }) => void }
const valid = (v: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim())

export function createFooterNewsletter(options: Options) {
  return define(options, {
    props: ['brand', 'tagline', 'columns', 'note', 'heading', 'text', 'placeholder'],
    defaults: { tagline: '', note: '', heading: 'Stay in touch', text: 'One email a month.', placeholder: 'you@example.com' },
    local: { done: false, error: '' },
    reveal: 0.1,
    view: (p, l) => ({
      brand: p.brand ?? '', mark: (p.brand ?? 'U').slice(0, 1), tagline: p.tagline ?? '', done: l.done, error: l.error, year: String(new Date().getFullYear()), note: p.note ?? '', heading: p.heading ?? '', text: p.text ?? '', placeholder: p.placeholder ?? '',
      columns: (p.columns ?? []).map((c, i) => ({ ...c, i, links: c.links.map((t) => ({ id: `${c.id}:${t}`, t })) })),
    }),
    actions: (ctx) => ({
      navigate(label: string) {
        ctx.emit('navigate', { label })
      },
      top() {
        const reduced = typeof matchMedia !== 'undefined' && matchMedia('(prefers-reduced-motion: reduce)').matches
        window.scrollTo({ top: 0, behavior: reduced ? 'auto' : 'smooth' })
      },
    }),
    mount(el, ctx) {
      if (!el) return
      const submit = (e: Event) => {
        e.preventDefault()
        const input = el.querySelector<HTMLInputElement>('input[type="email"]')
        const email = (input?.value ?? '').trim()
        if (!valid(email)) {
          ctx.update({ error: email ? 'Check the address and try again.' : 'Enter your email.' })
          const form = el.querySelector<HTMLElement>('form')
          if (form && !matchMedia('(prefers-reduced-motion: reduce)').matches) animate(form, { translateX: [0, -7, 7, -4, 4, 0], duration: 400, ease: 'outQuad' })
          return
        }
        ctx.update({ done: true, error: '' })
        ctx.emit('subscribe', { email })
      }
      el.addEventListener('submit', submit)
      return () => el.removeEventListener('submit', submit)
    },
  })
}
