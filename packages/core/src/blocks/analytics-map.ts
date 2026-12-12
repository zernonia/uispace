// Analytics map: live visitors on a dot map, with headline figures, the top countries and the
// split by device. While it is live, a visitor arrives every few seconds.
import { define } from '../define'
import type { MapPoint } from '../components/flow-map'
import type { GeoInput } from '../components/map-kit'
import type { BarListItem } from '../components/bar-list'
import type { DonutDatum } from '../components/donut-chart'
import { keep } from './map-memo'
export type { MapPoint, GeoInput, BarListItem, DonutDatum }

export interface VisitorFigure { id: string; label: string; value: number; previous?: number; points?: number[] }
type Options = {
  heading?: string; subheading?: string
  geo: GeoInput; visitors: MapPoint[]; countries?: BarListItem[]; devices?: DonutDatum[]; figures?: VisitorFigure[]
  /** A visitor arrives every few seconds while true. Default true. */
  live?: boolean
  onVisit?: (e: { id: string }) => void
}

export function createAnalyticsMap(options: Options) {
  const merged = keep<MapPoint[]>()
  return define(options, {
    props: ['heading', 'subheading', 'geo', 'visitors', 'countries', 'devices', 'figures', 'live'],
    defaults: { live: true },
    local: { extra: {} as Record<string, number>, arrived: 0 },
    reveal: 0.15,
    view: (p, l) => {
      const points = merged([p.visitors, l.extra], () => (p.visitors ?? []).map((v) => (l.extra[v.id] ? { ...v, value: (v.value ?? 0) + l.extra[v.id] } : v)))
      return {
        heading: p.heading ?? '', subheading: p.subheading ?? '',
        geo: p.geo, points,
        countries: p.countries ?? [], devices: p.devices ?? [],
        figures: (p.figures ?? []).map((f, i) => ({ ...f, value: i === 0 ? f.value + l.arrived : f.value })),
        live: p.live !== false,
        liveLabel: p.live !== false ? 'Live' : 'Paused',
      }
    },
    actions: (ctx) => ({
      /** One more visitor, at a place picked by its share of the traffic. */
      visit() {
        const list = ctx.props().visitors ?? []
        if (!list.length) return
        const total = list.reduce((a, v) => a + (v.value ?? 1), 0)
        let r = Math.random() * total
        const pick = list.find((v) => (r -= v.value ?? 1) <= 0) ?? list[0]
        const extra = { ...ctx.local().extra, [pick.id]: (ctx.local().extra[pick.id] ?? 0) + 1 }
        ctx.update({ extra, arrived: ctx.local().arrived + 1 })
        ctx.emit('visit', { id: pick.id })
      },
    }),
    mount: (el, ctx, actions) => {
      const id = setInterval(() => {
        if (ctx.props().live !== false && !document.hidden && el?.isConnected) actions.visit()
      }, 3200)
      return () => clearInterval(id)
    },
  })
}
