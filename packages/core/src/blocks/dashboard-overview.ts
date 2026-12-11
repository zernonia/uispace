// Dashboard overview: a range switcher over stat cards, a traffic chart and the top pages. Each
// range carries its own numbers, so switching re-draws every part at once.
import { define } from '../define'
import type { ChartSeries, ChartRow } from '../components/chart-kit'
import type { BarListItem } from '../components/bar-list'
export type { ChartSeries, ChartRow, BarListItem }

export interface OverviewStat { id: string; label: string; value: number; previous?: number; format?: 'number' | 'currency' | 'percent'; points?: number[]; better?: 'up' | 'down' }
export interface OverviewRange { id: string; label: string; stats: OverviewStat[]; series: ChartSeries[]; rows: ChartRow[]; pages: BarListItem[] }
type Options = { heading?: string; subheading?: string; ranges: OverviewRange[]; range?: string; onRangeChange?: (e: { range: string }) => void }

export function createDashboardOverview(options: Options) {
  return define(options, {
    props: ['heading', 'subheading', 'ranges', 'range'],
    local: { range: '' },
    reveal: 0.15,
    view: (p, l) => {
      const ranges = p.ranges ?? []
      const r = ranges.find((x) => x.id === (l.range || p.range)) ?? ranges[0]
      return {
        heading: p.heading ?? '', subheading: p.subheading ?? '',
        tabs: ranges.map((x) => ({ id: x.id, label: x.label })),
        rangeId: r?.id ?? '',
        stats: (r?.stats ?? []).map((s) => ({ ...s, period: `vs the ${(r?.label ?? '').toLowerCase()} before` })),
        series: r?.series ?? [],
        rows: r?.rows ?? [],
        pages: r?.pages ?? [],
      }
    },
    actions: (ctx) => ({
      range(id: string) {
        if (id === ctx.local().range) return
        ctx.update({ range: id })
        ctx.emit('rangeChange', { range: id })
      },
    }),
  })
}
