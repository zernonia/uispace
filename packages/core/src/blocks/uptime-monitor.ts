// Uptime monitor: edge locations on a street map coloured by health, with each one's latency and
// uptime in a list. Choosing a location on the map or in the list opens it in both.
import { define } from '../define'
import type { MapMarker } from '../components/tile-map'
import type { Day } from '../components/uptime-bars'
import { keep } from './map-memo'
export type { Day }

export type EdgeHealth = 'up' | 'degraded' | 'down'
export interface EdgeRegion { id: string; label: string; lng: number; lat: number; health: EdgeHealth; latency: number; uptime: number; days?: Day[] }
type Options = { heading?: string; subheading?: string; regions: EdgeRegion[]; selected?: string; onSelect?: (e: { id: string }) => void }

const TONE: Record<EdgeHealth, string> = { up: 'var(--us-ink-ok)', degraded: 'var(--us-ink-warn)', down: 'var(--us-ink-danger)' }
const WORD: Record<EdgeHealth, string> = { up: 'Operational', degraded: 'Degraded', down: 'Down' }
const STATUS: Record<EdgeHealth, 'online' | 'degraded' | 'offline'> = { up: 'online', degraded: 'degraded', down: 'offline' }

export function createUptimeMonitor(options: Options) {
  const markers = keep<MapMarker[]>()
  const services = keep<{ id: string; name: string; days: Day[] }[]>()
  return define(options, {
    props: ['heading', 'subheading', 'regions', 'selected'],
    local: { selected: '' },
    reveal: 0.15,
    view: (p, l) => {
      const regions = p.regions ?? []
      const sel = l.selected || p.selected || ''
      const counts = (h: EdgeHealth) => regions.filter((r) => r.health === h).length
      const worst: EdgeHealth = counts('down') ? 'down' : counts('degraded') ? 'degraded' : 'up'
      const chosen = regions.find((r) => r.id === sel)
      return {
        heading: p.heading ?? '', subheading: p.subheading ?? '',
        markers: markers([regions], () => regions.map((r) => ({ id: r.id, label: r.label, lng: r.lng, lat: r.lat, color: TONE[r.health], detail: `${WORD[r.health]} · ${r.latency} ms · ${r.uptime.toFixed(2)}%` }))),
        selected: sel,
        overall: worst === 'up' ? 'All locations operational' : `${counts('down') + counts('degraded')} of ${regions.length} locations need attention`,
        overallStatus: STATUS[worst],
        summary: `${counts('up')} up · ${counts('degraded')} degraded · ${counts('down')} down`,
        rows: regions.map((r) => ({ id: r.id, label: r.label, status: STATUS[r.health], word: WORD[r.health], latency: `${r.latency} ms`, uptime: `${r.uptime.toFixed(2)}%`, on: r.id === sel })),
        services: services([chosen, regions], () => (chosen ? [chosen] : regions.slice(0, 3)).map((r) => ({ id: r.id, name: r.label, days: r.days ?? [] }))),
        historyTitle: chosen ? `${chosen.label}, last 90 days` : 'Last 90 days',
      }
    },
    actions: (ctx) => ({
      select(id: string) {
        ctx.update({ selected: id })
        if (id) ctx.emit('select', { id })
      },
      /** From the map: it opens a marker, or closes one with ''. */
      fromMap(id: string) {
        if (id === ctx.local().selected) return
        ctx.update({ selected: id })
        if (id) ctx.emit('select', { id })
      },
    }),
  })
}
