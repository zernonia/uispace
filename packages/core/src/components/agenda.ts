// A day agenda: events placed on an hour grid by their times, a line for now, and the chosen
// event lifted with its details.
import { define } from '../define'

export interface AgendaEvent { id: string; title: string; start: string; end: string; where?: string; tone?: 'violet' | 'blue' | 'green' | 'amber' | 'rose' }
type Options = { events: AgendaEvent[]; day?: string; from?: number; to?: number; now?: string; onSelect?: (e: { id: string }) => void }

const mins = (t: string) => { const [h, m] = t.split(':').map(Number); return h * 60 + (m || 0) }
const label = (h: number) => `${((h + 11) % 12) + 1} ${h < 12 ? 'AM' : 'PM'}`

export function createAgenda(options: Options) {
  return define(options, {
    props: ['events', 'day', 'from', 'to', 'now'],
    defaults: { from: 8, to: 18, day: 'Today' },
    local: { selected: '' },
    view: (p, l) => {
      const from = p.from ?? 8, to = Math.max(from + 1, p.to ?? 18)
      const span = (to - from) * 60
      const at = (t: string) => `${(((mins(t) - from * 60) / span) * 100).toFixed(2)}%`
      // Only what falls between `from` and `to`; an event that runs past either end is cut there.
      const open = from * 60, shut = to * 60
      const events = [...(p.events ?? [])].filter((e) => mins(e.end) > open && mins(e.start) < shut).sort((a, b) => mins(a.start) - mins(b.start)).map((e, i) => ({
        ...e, i, tone: e.tone ?? 'violet', where: e.where ?? '',
        top: `${((Math.max(0, mins(e.start) - open) / span) * 100).toFixed(2)}%`, height: `${Math.max(4, ((Math.min(shut, mins(e.end)) - Math.max(open, mins(e.start))) / span) * 100).toFixed(2)}%`,
        time: `${e.start}–${e.end}`, on: l.selected === e.id,
      }))
      const nowOk = !!p.now && mins(p.now) >= from * 60 && mins(p.now) <= to * 60
      return { day: p.day ?? 'Today', hours: Array.from({ length: to - from + 1 }, (_, i) => ({ id: `h${i}`, label: label(from + i), top: `${((i * 60) / span) * 100}%` })), events, hasNow: nowOk, now: nowOk ? at(p.now!) : '0%', nowLabel: p.now ?? '', count: `${events.length} events` }
    },
    actions: ({ local, update, emit }) => ({
      select(id: string) {
        update({ selected: local().selected === id ? '' : id })
        emit('select', { id })
      },
    }),
  })
}
