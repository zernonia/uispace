// A status page's uptime: a bar per day per service, rising in one after another, each telling
// its day and state on hover or focus.
import { define } from '../define'

export type Day = 'up' | 'degraded' | 'down' | 'none'
export interface Service { id: string; name: string; days: Day[] }
type Options = { services: Service[]; label?: string }
const WORD: Record<Day, string> = { up: 'No incidents', degraded: 'Degraded performance', down: 'Outage', none: 'No data' }

export function createUptimeBars(options: Options) {
  return define(options, {
    props: ['services', 'label'],
    defaults: { label: '' },
    local: { hover: '', warm: false },
    reveal: 0.3,
    view: (p, l) => {
      const services = (p.services ?? []).map((s) => {
        const n = s.days.length
        const known = s.days.filter((d) => d !== 'none')
        const pct = known.length ? (known.filter((d) => d === 'up').length + known.filter((d) => d === 'degraded').length * 0.5) / known.length : 1
        const state: Day = s.days[n - 1] ?? 'none'
        return {
          id: s.id, name: s.name, uptime: `${(pct * 100).toFixed(2)}% uptime`, state, stateText: state === 'up' ? 'Operational' : WORD[state],
          days: s.days.map((d, i) => {
            const ago = n - 1 - i
            const when = ago === 0 ? 'Today' : ago === 1 ? 'Yesterday' : `${ago} days ago`
            return { id: `${s.id}-${i}`, i, d, key: `${s.id}-${i}`, tip: `${when}: ${WORD[d]}`, on: l.hover === `${s.id}-${i}` }
          }),
          span: `${n} days ago`,
        }
      })
      return { label: p.label ?? '', warm: l.warm, services, all: services.every((s) => s.state === 'up') ? 'All systems operational' : 'Some systems are degraded' , ok: services.every((s) => s.state === 'up') }
    },
    actions: ({ update, local }) => {
      // Moving from one bar to the next leaves the first a moment before it enters the second.
      // A tip that was showing in the last 400ms makes the next one show at once (data-warm),
      // so only the first tip of a sweep rises in.
      let left = 0
      return {
        hover(key: string) { update({ hover: key, warm: local().hover !== '' || performance.now() - left < 400 }) },
        leave() { left = performance.now(); update({ hover: '' }) },
      }
    },
  })
}
