// Revenue mix: switch between views (by product, by region…) and the pie, the monthly columns
// and the total all redraw.
import { define } from '../define'
import type { PieDatum } from '../components/pie-chart'
import type { ChartSeries, ChartRow } from '../components/chart-kit'
export type { PieDatum, ChartSeries, ChartRow }

export interface MixView { id: string; label: string; slices: PieDatum[]; series: ChartSeries[]; rows: ChartRow[]; total: number; previous?: number }
type Options = { heading?: string; subheading?: string; views: MixView[]; current?: string; onViewChange?: (e: { view: string }) => void }

const FORMAT: Intl.NumberFormatOptions = { style: 'currency', currency: 'USD', notation: 'compact', maximumFractionDigits: 1 }

export function createRevenueMix(options: Options) {
  return define(options, {
    props: ['heading', 'subheading', 'views', 'current'],
    local: { view: '' },
    reveal: 0.15,
    view: (p, l) => {
      const views = p.views ?? []
      const v = views.find((x) => x.id === (l.view || p.current)) ?? views[0]
      const top = [...(v?.slices ?? [])].sort((a, b) => b.value - a.value)[0]
      const sum = (v?.slices ?? []).reduce((a, s) => a + s.value, 0)
      return {
        heading: p.heading ?? '', subheading: p.subheading ?? '',
        tabs: views.map((x) => ({ id: x.id, label: x.label })),
        viewId: v?.id ?? '',
        slices: v?.slices ?? [], series: v?.series ?? [], rows: v?.rows ?? [],
        total: v?.total ?? 0, previous: v?.previous, format: FORMAT,
        lead: top ? `${top.label} leads with ${Math.round((top.value / (sum || 1)) * 100)}%` : '',
      }
    },
    actions: (ctx) => ({
      pick(id: string) { if (id !== ctx.local().view) { ctx.update({ view: id }); ctx.emit('viewChange', { view: id }) } },
    }),
  })
}
