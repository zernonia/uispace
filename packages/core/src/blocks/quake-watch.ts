// Quake watch: a heatmap of where earthquakes cluster, on a globe, with a magnitude filter and
// the strongest of them listed.
import { define } from '../define'
import type { MapPoint } from '../components/flow-map'
import type { BarListItem } from '../components/bar-list'
import { keep } from './map-memo'
export type { MapPoint }

const FORMAT: Intl.NumberFormatOptions = { minimumFractionDigits: 1, maximumFractionDigits: 1 }
type Options = { heading?: string; subheading?: string; points: MapPoint[]; label?: string; thresholds?: number[]; minimum?: number; onFilter?: (e: { minimum: number }) => void }

export function createQuakeWatch(options: Options) {
  const shown = keep<MapPoint[]>()
  const strongest = keep<BarListItem[]>()
  return define(options, {
    props: ['heading', 'subheading', 'points', 'label', 'thresholds', 'minimum'],
    defaults: { thresholds: [5, 6] },
    local: { minimum: -1 },
    reveal: 0.15,
    view: (p, l) => {
      const min = l.minimum >= 0 ? l.minimum : (p.minimum ?? 0)
      const all = p.points ?? []
      const points = shown([all, min], () => all.filter((x) => (x.value ?? 0) >= min))
      const fmt = new Intl.NumberFormat(undefined, { minimumFractionDigits: 1, maximumFractionDigits: 1 })
      return {
        heading: p.heading ?? '', subheading: p.subheading ?? '',
        filters: [{ value: '0', label: 'All' }, ...(p.thresholds ?? []).map((t) => ({ value: String(t), label: `${fmt.format(t)}+` }))],
        filter: [String(min)],
        points,
        label: p.label ?? 'Earthquakes',
        format: FORMAT,
        strongest: strongest([points], () => [...points].sort((a, b) => (b.value ?? 0) - (a.value ?? 0)).slice(0, 6).map((x) => ({ label: `${x.label} · ${Math.abs(x.lat).toFixed(0)}°${x.lat >= 0 ? 'N' : 'S'} ${Math.abs(x.lng).toFixed(0)}°${x.lng >= 0 ? 'E' : 'W'}`, value: x.value ?? 0 }))),
        count: `${new Intl.NumberFormat().format(points.length)} of ${new Intl.NumberFormat().format(all.length)}`,
        strongestTitle: min ? `Magnitude ${fmt.format(min)} and up` : '',
      }
    },
    actions: (ctx) => ({
      filter(value: string[]) {
        const minimum = Number(value[0] ?? 0) || 0
        ctx.update({ minimum })
        ctx.emit('filter', { minimum })
      },
    }),
  })
}
