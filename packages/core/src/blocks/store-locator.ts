// Store locator: search the stores, pick one in the list or on the map, and both follow. Each
// store says whether it is open now.
import { define } from '../define'
import type { MapMarker } from '../components/tile-map'
import { keep } from './map-memo'
export type { MapMarker }

export interface StoreLocation { id: string; name: string; address: string; lng: number; lat: number; opens: number; closes: number; phone?: string; tags?: string[] }
type Options = { heading?: string; subheading?: string; stores: StoreLocation[]; query?: string; selected?: string; onSelect?: (e: { id: string }) => void }

const hhmm = (h: number) => `${Math.floor(h)}:${String(Math.round((h % 1) * 60)).padStart(2, '0')}`

export function createStoreLocator(options: Options) {
  const markers = keep<MapMarker[]>()
  return define(options, {
    props: ['heading', 'subheading', 'stores', 'query', 'selected'],
    local: { query: null as string | null, selected: '', hour: new Date().getHours() + new Date().getMinutes() / 60 },
    reveal: 0.15,
    view: (p, l) => {
      const q = (l.query ?? p.query ?? '').trim().toLowerCase()
      const all = p.stores ?? []
      const found = q ? all.filter((s) => `${s.name} ${s.address} ${(s.tags ?? []).join(' ')}`.toLowerCase().includes(q)) : all
      const sel = l.selected || p.selected || ''
      const key = found.map((s) => s.id).join()
      return {
        heading: p.heading ?? '', subheading: p.subheading ?? '',
        query: l.query ?? p.query ?? '',
        markers: markers([key, p.stores], () => found.map((s) => ({ id: s.id, label: s.name, lng: s.lng, lat: s.lat, detail: s.address }))),
        selected: found.some((s) => s.id === sel) ? sel : '',
        rows: found.map((s) => {
          const open = l.hour >= s.opens && l.hour < s.closes
          return { id: s.id, name: s.name, address: s.address, hours: `${hhmm(s.opens)}–${hhmm(s.closes)}`, open, openText: open ? 'Open' : 'Closed', tags: (s.tags ?? []).join(' · '), on: s.id === sel }
        }),
        count: q ? `${found.length} of ${all.length} stores match “${l.query ?? p.query}”` : `${all.length} stores`,
        empty: !found.length,
      }
    },
    actions: (ctx) => ({
      search(value: string) {
        ctx.update({ query: value })
      },
      select(id: string) {
        if (id === ctx.local().selected) return
        ctx.update({ selected: id })
        if (id) ctx.emit('select', { id })
      },
    }),
  })
}
