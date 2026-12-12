// Analytics card: one headline number over a small dot map of where it comes from.
import { define } from '../define'
import type { MapPoint } from '../components/flow-map'
import type { GeoInput } from '../components/map-kit'
export type { MapPoint, GeoInput }

type Options = { label?: string; value: number; previous?: number; period?: string; geo: GeoInput; points: MapPoint[] }

export function createAnalyticsCard(options: Options) {
  return define(options, {
    props: ['label', 'value', 'previous', 'period', 'geo', 'points'],
    local: {},
    view: (p) => {
      const delta = p.previous ? (p.value - p.previous) / p.previous : 0
      const up = delta >= 0
      return {
        label: p.label ?? 'Active users',
        value: new Intl.NumberFormat().format(p.value ?? 0),
        delta: p.previous ? `${up ? '+' : '−'}${Math.abs(delta * 100).toFixed(1)}%` : '',
        dir: up ? 'up' : 'down',
        deltaText: p.previous ? `${up ? 'Up' : 'Down'} ${Math.abs(delta * 100).toFixed(1)}% ${p.period ? `on ${p.period}` : ''}`.trim() : '',
        period: p.period ?? '',
        geo: p.geo, points: p.points ?? [],
        places: `${(p.points ?? []).length} places`,
      }
    },
  })
}
