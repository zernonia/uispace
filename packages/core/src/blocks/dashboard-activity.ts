// A live activity feed: while Live is on, new events slide in at the top and the counters above
// tick up; pausing holds the feed still.
import { define } from '../define'

export type ActivityKind = 'signup' | 'purchase' | 'deploy' | 'comment' | 'alert'
export interface Activity { id: string; who: string; action: string; target: string; time: string; kind: ActivityKind; /** A photo of who did it. */ avatar?: string }
type Options = { heading?: string; items: Activity[]; incoming?: Omit<Activity, 'id' | 'time'>[]; interval?: number }

export function createDashboardActivity(options: Options) {
  let timer: ReturnType<typeof setInterval> | undefined
  let n = 0
  return define(options, {
    props: ['heading', 'items', 'incoming', 'interval'],
    defaults: { heading: 'Activity', incoming: [], interval: 2600 },
    local: { live: true, added: [] as Activity[] },
    reveal: 0.15,
    view: (p, l) => {
      const all = [...l.added, ...(p.items ?? [])].slice(0, 8)
      const count = (k: ActivityKind) => [...l.added, ...(p.items ?? [])].filter((a) => a.kind === k).length
      return {
        heading: p.heading ?? '', live: l.live,
        stats: [{ id: 'signup', label: 'Sign-ups', n: count('signup') }, { id: 'purchase', label: 'Purchases', n: count('purchase') }, { id: 'deploy', label: 'Deploys', n: count('deploy') }],
        items: all.map((a, i) => ({ ...a, i, initials: a.who.split(/\s+/).map((w) => w[0]).join('').slice(0, 2), fresh: l.added.includes(a) })),
      }
    },
    actions: (ctx) => ({
      toggle() {
        ctx.update({ live: !ctx.local().live })
      },
    }),
    mount(el, ctx) {
      if (typeof matchMedia !== 'undefined' && matchMedia('(prefers-reduced-motion: reduce)').matches) ctx.update({ live: false })
      timer = setInterval(() => {
        const pool = ctx.props().incoming ?? []
        if (!ctx.local().live || !pool.length || document.hidden || !ctx.local()) return
        const next = { ...pool[n % pool.length], id: `live${n++}`, time: 'just now' }
        ctx.update({ added: [next, ...ctx.local().added].slice(0, 6) })
      }, ctx.props().interval ?? 2600)
      return () => clearInterval(timer)
    },
  })
}
