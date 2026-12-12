// Choropleth report: one metric by country on a choropleth, with tabs to switch the metric and
// the leading countries ranked beside the map.
import { define } from '../define'
import type { GeoInput, MapValue } from '../components/choropleth-map'
import type { BarListItem } from '../components/bar-list'
import { keep } from './map-memo'
export type { GeoInput, MapValue }

export interface MapMetric { id: string; label: string; data: MapValue[]; format?: Intl.NumberFormatOptions; tint?: string }
type Options = { heading?: string; subheading?: string; geo: GeoInput; metrics: MapMetric[]; metric?: string; top?: number; onMetricChange?: (e: { id: string }) => void }

export function createChoroplethReport(options: Options) {
  const ranked = keep<BarListItem[]>()
  return define(options, {
    props: ['heading', 'subheading', 'geo', 'metrics', 'metric', 'top'],
    defaults: { top: 6 },
    local: { metric: '' },
    reveal: 0.15,
    view: (p, l) => {
      const metrics = p.metrics ?? []
      const m = metrics.find((x) => x.id === (l.metric || p.metric)) ?? metrics[0]
      const fmt = new Intl.NumberFormat(undefined, m?.format)
      const values = m?.data ?? []
      return {
        heading: p.heading ?? '', subheading: p.subheading ?? '',
        tabs: metrics.map((x) => ({ id: x.id, label: x.label })),
        metricId: m?.id ?? '',
        label: m?.label ?? '',
        geo: p.geo, data: values, format: m?.format, tint: m?.tint ?? 'var(--uv-chart-1)',
        top: ranked([m, p.top], () => [...values].sort((a, b) => b.value - a.value).slice(0, p.top ?? 6).map((v) => ({ label: v.id, value: v.value }))),
        topCount: p.top ?? 6,
        rankTitle: `Top ${p.top ?? 6} by ${(m?.label ?? '').toLowerCase()}`,
        countries: `${values.length} countries`,
        best: values.length ? `${[...values].sort((a, b) => b.value - a.value)[0].id} leads with ${fmt.format(Math.max(...values.map((v) => v.value)))}` : '',
      }
    },
    actions: (ctx) => ({
      metric(id: string) {
        if (id === (ctx.local().metric || ctx.props().metric)) return
        ctx.update({ metric: id })
        ctx.emit('metricChange', { id })
      },
    }),
  })
}
