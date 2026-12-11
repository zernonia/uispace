// Uptime at a glance: the overall status, uptime, incidents and response time worked out from
// the services' days, the bars per service, and a chart of response times.
import { define } from '../define'
import type { Service } from '../components/uptime-bars'
import type { ChartDatum } from '../components/line-chart'
import type { StatusKind } from '../components/status'
export type { Service, ChartDatum, StatusKind }

type Options = { heading?: string; subheading?: string; services: Service[]; latency: ChartDatum[]; status?: StatusKind; label?: string }

export function createDashboardUptime(options: Options) {
  return define(options, {
    props: ['heading', 'subheading', 'services', 'latency', 'status', 'label'],
    defaults: { status: 'online', label: 'All systems normal' },
    reveal: 0.15,
    view: (p) => {
      const days = (p.services ?? []).flatMap((s) => s.days).filter((d) => d !== 'none')
      const up = days.filter((d) => d === 'up').length
      const bad = days.length - up
      const lat = p.latency ?? []
      const avg = lat.length ? Math.round(lat.reduce((a, d) => a + d.value, 0) / lat.length) : 0
      return {
        heading: p.heading ?? '', subheading: p.subheading ?? '',
        services: p.services ?? [],
        latency: lat,
        status: p.status ?? 'online',
        label: p.label ?? '',
        figures: [
          { id: 'uptime', label: 'Uptime', value: days.length ? `${((up / days.length) * 100).toFixed(2)}%` : '—' },
          { id: 'incidents', label: 'Incident days', value: String(bad) },
          { id: 'latency', label: 'Avg response', value: `${avg} ms` },
        ],
      }
    },
  })
}
