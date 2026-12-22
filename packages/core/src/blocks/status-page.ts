// A public status page: the overall state, each component with its uptime bars, and incidents
// whose updates unfold as a timeline. Subscribing confirms in place.
import { define } from '../define'

export type ComponentState = 'operational' | 'degraded' | 'outage' | 'maintenance'
export type DayState = 'up' | 'degraded' | 'down' | 'none'
export interface StatusComponent { id: string; name: string; state: ComponentState; days: DayState[]; /** The measured uptime in per cent; worked out from the days when left out. */ uptime?: number }
export interface IncidentUpdate { id: string; time: string; state: 'investigating' | 'identified' | 'monitoring' | 'resolved'; text: string }
export interface Incident { id: string; title: string; date: string; updates: IncidentUpdate[] }
type Options = { brand: string; components: StatusComponent[]; incidents?: Incident[]; onSubscribe?: (e: Record<string, never>) => void }
const WORD: Record<ComponentState, string> = { operational: 'Operational', degraded: 'Degraded performance', outage: 'Outage', maintenance: 'Maintenance' }
const STEP: Record<IncidentUpdate['state'], string> = { investigating: 'Investigating', identified: 'Identified', monitoring: 'Monitoring', resolved: 'Resolved' }

export function createStatusPage(options: Options) {
  return define(options, {
    props: ['brand', 'components', 'incidents'],
    defaults: { incidents: [] },
    local: { open: [] as string[], subscribed: false },
    reveal: 0.15,
    view: (p, l) => {
      const comps = p.components ?? []
      const worst = comps.some((c) => c.state === 'outage') ? 'outage' : comps.some((c) => c.state === 'degraded') ? 'degraded' : comps.some((c) => c.state === 'maintenance') ? 'maintenance' : 'operational'
      return {
        brand: p.brand ?? '', state: worst, subscribed: l.subscribed,
        headline: worst === 'operational' ? 'All systems operational' : worst === 'outage' ? 'Some systems are down' : worst === 'maintenance' ? 'Scheduled maintenance in progress' : 'Some systems are degraded',
        components: comps.map((c, i) => {
          const days = c.days.map((d, j) => ({ id: `${c.id}${j}`, d, j }))
          const known = c.days.filter((d) => d !== 'none')
          const up = known.length ? (known.filter((d) => d === 'up').length + known.filter((d) => d === 'degraded').length * 0.5) / known.length : 1
          return { ...c, i, word: WORD[c.state], days, uptime: `${(c.uptime ?? up * 100).toFixed(2)}% uptime` }
        }),
        incidents: (p.incidents ?? []).map((x, i) => {
          const latest = x.updates[0]
          const open = l.open.includes(x.id)
          return { ...x, i, open, latest: latest ? STEP[latest.state] : '', latestState: latest?.state ?? 'resolved', summary: latest?.text ?? '', more: x.updates.length > 1 ? `${open ? 'Hide' : 'Show'} ${x.updates.length - 1} earlier update${x.updates.length > 2 ? 's' : ''}` : '',
            earlier: x.updates.slice(1).map((u, j) => ({ ...u, j, word: STEP[u.state] })) }
        }),
        quiet: !(p.incidents ?? []).length,
      }
    },
    actions: (ctx) => ({
      toggle(id: string) {
        const o = ctx.local().open
        ctx.update({ open: o.includes(id) ? o.filter((x) => x !== id) : [...o, id] })
      },
      follow() {
        ctx.update({ subscribed: true })
        ctx.emit('subscribe', {})
      },
    }),
  })
}
