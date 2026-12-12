// Community globe: where the members are, on a turning globe, with each member's local time.
// "Awake now" keeps only those for whom it is daytime; choosing a member turns the globe to them.
import { define } from '../define'
import type { MapPoint } from '../components/flow-map'
import type { GeoInput } from '../components/map-kit'
import { keep } from './map-memo'
export type { GeoInput }

export interface CommunityMember { id: string; name: string; city: string; lng: number; lat: number; utcOffset: number; role?: string; photo?: string }
type Options = { heading?: string; subheading?: string; geo: GeoInput; members: CommunityMember[]; awakeOnly?: boolean; onSelect?: (e: { id: string }) => void }

/** Daytime: 8:00 to 22:59 where they are. */
const awake = (h: number) => h >= 8 && h < 23
const localTime = (offset: number, now: number) => {
  const d = new Date(now + offset * 3_600_000)
  return { h: d.getUTCHours(), text: `${String(d.getUTCHours()).padStart(2, '0')}:${String(d.getUTCMinutes()).padStart(2, '0')}` }
}

export function createCommunityGlobe(options: Options) {
  const markers = keep<MapPoint[]>()
  return define(options, {
    props: ['heading', 'subheading', 'geo', 'members', 'awakeOnly'],
    local: { awakeOnly: null as boolean | null, selected: '', now: Date.now() },
    reveal: 0.15,
    view: (p, l) => {
      const only = l.awakeOnly ?? !!p.awakeOnly
      const rows = (p.members ?? []).map((m) => {
        const t = localTime(m.utcOffset, l.now)
        return { ...m, time: t.text, awake: awake(t.h), hour: t.h }
      })
      const shown = only ? rows.filter((r) => r.awake) : rows
      const key = shown.map((r) => r.id).join()
      const facing = l.selected || shown[0]?.id || ''
      return {
        heading: p.heading ?? '', subheading: p.subheading ?? '',
        geo: p.geo,
        markers: markers([key, p.members], () => shown.map((r) => ({ id: r.id, label: `${r.name}, ${r.city}`, lng: r.lng, lat: r.lat }))),
        members: shown.map((r) => ({ id: r.id, name: r.name, city: r.city, role: r.role ?? '', photo: r.photo ?? '', initials: r.name.split(' ').map((w) => w[0]).join('').slice(0, 2), time: r.time, awake: r.awake, state: r.awake ? 'Awake' : 'Asleep', on: r.id === l.selected, label: `${r.name}, ${r.city}, ${r.time} local, ${r.awake ? 'awake' : 'asleep'}` })),
        selected: facing,
        // Once someone is chosen, the globe holds still on them.
        still: !!l.selected,
        awakeOnly: only,
        count: `${shown.length} of ${rows.length} members`,
        awakeCount: `${rows.filter((r) => r.awake).length} awake now`,
      }
    },
    actions: (ctx) => ({
      select(id: string) {
        ctx.update({ selected: id })
        ctx.emit('select', { id })
      },
      toggleAwake() {
        ctx.update({ awakeOnly: !(ctx.local().awakeOnly ?? !!ctx.props().awakeOnly) })
      },
    }),
    // Local times move on with the clock.
    mount: (_el, ctx) => {
      const id = setInterval(() => ctx.update({ now: Date.now() }), 30_000)
      return () => clearInterval(id)
    },
  })
}
