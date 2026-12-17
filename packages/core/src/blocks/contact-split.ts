// Contact in two halves: ways to reach the team beside a map with a bouncing pin, and a form with
// topic chips that turns into a thank-you once sent.
import { animate } from 'animejs'
import { define } from '../define'

export interface ContactWay { id: string; label: string; value: string }
type Options = { heading: string; subheading?: string; ways: ContactWay[]; topics?: string[]; city?: string; onSend?: (e: { topic: string; name: string; email: string; message: string }) => void }
const valid = (v: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim())

export function createContactSplit(options: Options) {
  return define(options, {
    props: ['heading', 'subheading', 'ways', 'topics', 'city'],
    defaults: { subheading: '', topics: ['Sales', 'Support', 'Press', 'Other'], city: '' },
    local: { topic: '', phase: 'idle' as 'idle' | 'busy' | 'done', error: '', name: '' },
    reveal: 0.15,
    view: (p, l) => {
      const topics = p.topics ?? []
      const topic = l.topic || topics[0] || ''
      return {
        heading: p.heading ?? '', subheading: p.subheading ?? '', city: p.city ?? '', busy: l.phase === 'busy', done: l.phase === 'done', error: l.error, name: l.name,
        ways: (p.ways ?? []).map((w, i) => ({ ...w, i })),
        topicPick: topic,
        topics: topics.map((t) => ({ id: t, t, on: t === topic })),
      }
    },
    actions: (ctx) => ({
      topic(t: string) { ctx.update({ topic: t }) },
      again() { ctx.update({ phase: 'idle', name: '' }) },
    }),
    mount(el, ctx) {
      if (!el) return
      const submit = (e: Event) => {
        e.preventDefault()
        if (ctx.local().phase !== 'idle') return
        const form = e.target as HTMLFormElement
        const data = new FormData(form)
        const name = String(data.get('name') ?? '').trim()
        const email = String(data.get('email') ?? '').trim()
        const message = String(data.get('message') ?? '').trim()
        const error = !name ? 'Tell us your name.' : !valid(email) ? 'Check your email address.' : message.length < 10 ? 'Write a little more so we can help.' : ''
        if (error) {
          ctx.update({ error })
          if (!matchMedia('(prefers-reduced-motion: reduce)').matches) animate(form, { translateX: [0, -7, 7, -4, 4, 0], duration: 400, ease: 'outQuad' })
          return
        }
        ctx.update({ error: '', phase: 'busy' })
        const topic = ctx.local().topic || ctx.props().topics?.[0] || ''
        setTimeout(() => {
          ctx.update({ phase: 'done', name: name.split(/\s+/)[0] })
          ctx.emit('send', { topic, name, email, message })
        }, 900)
      }
      el.addEventListener('submit', submit)
      return () => el.removeEventListener('submit', submit)
    },
  })
}
