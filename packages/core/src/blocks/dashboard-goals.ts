// Goals: a ring per target filling to how far along it is, and an overall score on a gauge.
import { define } from '../define'
import type { GaugeZone } from '../components/gauge-chart'
export type { GaugeZone }

export interface GoalItem { id: string; label: string; value: number; target: number; unit?: string }
type Options = { heading?: string; subheading?: string; goals: GoalItem[]; score: number; scoreLabel?: string; zones?: GaugeZone[] }

export function createDashboardGoals(options: Options) {
  const nf = new Intl.NumberFormat(undefined, { notation: 'compact', maximumFractionDigits: 1 })
  return define(options, {
    props: ['heading', 'subheading', 'goals', 'score', 'scoreLabel', 'zones'],
    defaults: { scoreLabel: 'Health score' },
    reveal: 0.15,
    view: (p) => {
      const goals = (p.goals ?? []).map((g) => ({ ...g, pct: `${Math.round((g.value / (g.target || 1)) * 100)}%`, percent: Math.min(100, Math.round((g.value / (g.target || 1)) * 100)), text: `${nf.format(g.value)} of ${nf.format(g.target)}${g.unit ?? ''}`, met: g.value >= g.target }))
      return {
        heading: p.heading ?? '', subheading: p.subheading ?? '',
        goals,
        score: p.score ?? 0,
        scoreLabel: p.scoreLabel ?? '',
        zones: p.zones,
        met: `${goals.filter((g) => g.met).length} of ${goals.length} met`,
      }
    },
  })
}
