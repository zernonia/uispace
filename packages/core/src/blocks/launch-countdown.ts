// A launch countdown: a flip clock to the date, the people already waiting, and an email form
// that adds you to them.
import { define } from '../define'
import type { Avatar } from '../components/avatar-stack'
export type { Avatar }

type Options = { heading?: string; subheading?: string; to?: number; days?: number; people?: Avatar[]; count?: number; button?: string; onJoin?: (e: { email: string }) => void }

export function createLaunchCountdown(options: Options) {
  const start = Date.now()
  return define(options, {
    props: ['heading', 'subheading', 'to', 'days', 'people', 'count', 'button'],
    defaults: { days: 12, people: [], count: 1280, button: 'Notify me' },
    local: { joined: false, error: '', email: '' },
    reveal: 0.15,
    view: (p, l) => {
      const count = (p.count ?? 0) + (l.joined ? 1 : 0)
      const people = p.people ?? []
      return {
        heading: p.heading ?? '', subheading: p.subheading ?? '',
        to: p.to ?? start + (p.days ?? 12) * 864e5 + 3 * 36e5 + 17 * 6e4,
        people: l.joined ? [...people, { id: 'you', name: 'You', color: 'var(--ui-primary)' }] : people,
        countText: `${new Intl.NumberFormat().format(count)} people waiting`,
        joined: l.joined,
        error: l.error,
        button: p.button ?? '',
        thanks: `You’re on the list${l.email ? `, ${l.email.split('@')[0]}` : ''}. We’ll email you at launch.`,
      }
    },
    actions: (ctx) => ({
      join(email: string) {
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return ctx.update({ error: 'That email doesn’t look right.' })
        ctx.update({ joined: true, error: '', email })
        ctx.emit('join', { email })
      },
    }),
    mount(el, _ctx, actions) {
      const form = el?.querySelector('form')
      const onSubmit = (e: Event) => { e.preventDefault(); actions.join((form?.querySelector('input') as HTMLInputElement | null)?.value.trim() ?? '') }
      form?.addEventListener('submit', onSubmit)
      return () => form?.removeEventListener('submit', onSubmit)
    },
  })
}
