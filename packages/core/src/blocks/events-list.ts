// Upcoming events grouped by month, each with a date tile; chips filter online from in person,
// and RSVP flips to “Going” while the seats left count down.
import { define } from '../define'

export interface EventItem { id: string; title: string; date: string; time: string; place: string; online?: boolean; seats?: number; hue?: number }
type Options = { heading: string; subheading?: string; events: EventItem[]; button?: string; joined?: string; onRsvp?: (e: { id: string; going: boolean }) => void }
const MONTH = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
const LONG = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December']

export function createEventsList(options: Options) {
  return define(options, {
    props: ['heading', 'subheading', 'events', 'button', 'joined'],
    defaults: { subheading: '', button: 'RSVP', joined: 'Going' },
    local: { filter: 'all' as 'all' | 'online' | 'person', going: [] as string[] },
    reveal: 0.15,
    view: (p, l) => {
      const list = (p.events ?? []).filter((e) => l.filter === 'all' || (l.filter === 'online') === !!e.online).slice().sort((a, b) => a.date.localeCompare(b.date))
      const items = list.map((e, i) => {
        const [y, m, d] = e.date.split('-').map(Number)
        const going = l.going.includes(e.id)
        const left = e.seats === undefined ? -1 : e.seats - (going ? 1 : 0)
        return { ...e, i, group: `${y}-${m}`, groupLabel: `${LONG[m - 1]} ${y}`, day: String(d), month: MONTH[m - 1], hue: e.hue ?? (i * 55 + 200) % 360, where: e.online ? 'Online' : e.place, going, full: left === 0 && !going,
          seats: left < 0 ? '' : left === 0 ? 'Full' : `${left} ${left === 1 ? 'place' : 'places'} left`, low: left > 0 && left <= 5, label: (going ? p.joined : p.button) ?? '' }
      })
      const groups = [...new Set(items.map((x) => x.group))].map((id) => ({ id, label: items.find((x) => x.group === id)!.groupLabel, items: items.filter((x) => x.group === id) }))
      const chip = (id: 'all' | 'online' | 'person', label: string) => ({ id, label, on: l.filter === id })
      return { heading: p.heading ?? '', subheading: p.subheading ?? '', groups, empty: !list.length, filters: (p.events ?? []).some((e) => e.online) && (p.events ?? []).some((e) => !e.online), filterPick: l.filter, chips: [chip('all', 'All'), chip('online', 'Online'), chip('person', 'In person')] }
    },
    actions: (ctx) => ({
      filter(id: 'all' | 'online' | 'person') {
        ctx.update({ filter: id })
      },
      rsvp(id: string) {
        const g = ctx.local().going
        const going = !g.includes(id)
        ctx.update({ going: going ? [...g, id] : g.filter((x) => x !== id) })
        ctx.emit('rsvp', { id, going })
      },
    }),
  })
}
