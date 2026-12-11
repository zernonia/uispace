// Contributions: a year's activity as a heatmap, the total counting up, the longest and current
// streaks, the best day, and a breakdown by language.
import { define } from '../define'
import type { HeatDatum } from '../components/heatmap-chart'
import type { BarListItem } from '../components/bar-list'
export type { HeatDatum, BarListItem }

type Options = { heading?: string; subheading?: string; days: HeatDatum[]; languages: BarListItem[]; unit?: string }

export function createDashboardContributions(options: Options) {
  return define(options, {
    props: ['heading', 'subheading', 'days', 'languages', 'unit'],
    defaults: { unit: 'contributions' },
    reveal: 0.15,
    view: (p) => {
      const days = [...(p.days ?? [])].sort((a, b) => a.date.localeCompare(b.date))
      let longest = 0, run = 0, best = days[0]
      for (const d of days) {
        run = d.value > 0 ? run + 1 : 0
        longest = Math.max(longest, run)
        if (!best || d.value > best.value) best = d
      }
      const bestDay = best ? new Date(`${best.date}T12:00:00`).toLocaleDateString(undefined, { month: 'short', day: 'numeric' }) : '—'
      return {
        heading: p.heading ?? '', subheading: p.subheading ?? '',
        days: p.days ?? [],
        languages: p.languages ?? [],
        unit: p.unit ?? '',
        total: days.reduce((a, d) => a + d.value, 0),
        figures: [
          { id: 'longest', label: 'Longest streak', value: `${longest} days` },
          { id: 'current', label: 'Current streak', value: `${run} days` },
          { id: 'best', label: 'Best day', value: best ? `${bestDay} · ${best.value}` : '—' },
        ],
      }
    },
  })
}
