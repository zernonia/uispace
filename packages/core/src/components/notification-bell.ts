// A notification bell: it swings and the badge bumps when something new arrives; opening it
// shows the latest, and the count clears once they are seen.
import { define } from '../define'
import type { Notice } from './notification-list'
export type { Notice } from './notification-list'

type Options = { items: Notice[]; onOpen?: (e: { id: string }) => void }

export function createNotificationBell(options: Options) {
  let seen = new Set((options.items ?? []).filter((n) => !n.unread).map((n) => n.id))
  let ring: ReturnType<typeof setTimeout> | undefined
  return define(options, {
    props: ['items'],
    local: { open: false, ringing: false, tick: 0 },
    view: (p, l) => {
      const items = (p.items ?? []).slice(0, 5).map((n, i) => ({ ...n, i, text: n.text ?? '', unread: !seen.has(n.id) }))
      const count = (p.items ?? []).filter((n) => !seen.has(n.id)).length
      return { open: l.open, ringing: l.ringing, count: count > 9 ? '9+' : String(count), any: count > 0, items, label: count ? `Notifications, ${count} unread` : 'Notifications', bump: l.tick }
    },
    actions: (ctx) => ({
      toggle() {
        const open = !ctx.local().open
        if (!open) for (const n of ctx.props().items ?? []) seen.add(n.id)
        ctx.update({ open })
      },
      close() {
        for (const n of ctx.props().items ?? []) seen.add(n.id)
        ctx.update({ open: false })
      },
      choose(id: string) {
        seen.add(id)
        ctx.emit('open', { id })
        ctx.update({ tick: ctx.local().tick })
      },
      ring() {
        clearTimeout(ring)
        ctx.update({ ringing: true, tick: ctx.local().tick + 1 })
        ring = setTimeout(() => ctx.update({ ringing: false }), 900)
      },
    }),
    mount(el, ctx, actions) {
      // New items arriving through props make the bell ring.
      let known = (ctx.props().items ?? []).length
      const check = setInterval(() => {
        const n = (ctx.props().items ?? []).length
        if (n > known) actions.ring()
        known = n
      }, 150)
      const outside = (e: PointerEvent) => { if (ctx.local().open && el && !el.contains(e.target as Node)) actions.close() }
      const esc = (e: KeyboardEvent) => { if (e.key === 'Escape' && ctx.local().open) actions.close() }
      document.addEventListener('pointerdown', outside)
      document.addEventListener('keydown', esc)
      return () => { clearInterval(check); clearTimeout(ring); document.removeEventListener('pointerdown', outside); document.removeEventListener('keydown', esc) }
    },
  })
}
