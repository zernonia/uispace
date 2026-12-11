// A planner: a week calendar beside the day's agenda; picking a day shows its events.
import { define } from '../define'
import type { AgendaEvent } from '../components/agenda'
export type { AgendaEvent }

type Options = { heading?: string; subheading?: string; days: Record<string, AgendaEvent[]>; value?: string; from?: number; to?: number; onSelect?: (e: { date: string }) => void }

export function createCalendarPlanner(options: Options) {
  const none: AgendaEvent[] = []
  return define(options, {
    props: ['heading', 'subheading', 'days', 'value', 'from', 'to'],
    defaults: { from: 8, to: 18 },
    local: { value: '' },
    reveal: 0.15,
    view: (p, l) => {
      const days = p.days ?? {}
      const value = l.value || p.value || Object.keys(days).sort()[0] || new Date().toISOString().slice(0, 10)
      const events = days[value] ?? none
      const busy = Object.keys(days).filter((d) => days[d]?.length).sort()
      return {
        heading: p.heading ?? '', subheading: p.subheading ?? '',
        value,
        events,
        from: p.from ?? 8,
        to: p.to ?? 18,
        day: new Date(`${value}T12:00:00`).toLocaleDateString(undefined, { weekday: 'long', day: 'numeric', month: 'long' }),
        countText: events.length ? `${events.length} ${events.length === 1 ? 'event' : 'events'}` : 'Nothing planned',
        empty: !events.length,
        busy: busy.map((d) => ({ id: d, label: new Date(`${d}T12:00:00`).toLocaleDateString(undefined, { weekday: 'short', day: 'numeric' }), count: days[d].length, on: d === value })),
      }
    },
    actions: (ctx) => ({
      pick(date: string) {
        if (date === ctx.local().value) return
        ctx.update({ value: date })
        ctx.emit('select', { date })
      },
    }),
  })
}
