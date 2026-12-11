// A conversion funnel beside where sign-ups came from, with the overall conversion and the step
// where most people leave worked out for you.
import { define } from '../define'
import type { ChartDatum } from '../components/funnel-chart'
import type { DonutDatum } from '../components/donut-chart'
export type { ChartDatum, DonutDatum }

type Options = { heading?: string; subheading?: string; steps: ChartDatum[]; sources: DonutDatum[]; sourcesLabel?: string }

export function createDashboardFunnel(options: Options) {
  const nf = new Intl.NumberFormat()
  return define(options, {
    props: ['heading', 'subheading', 'steps', 'sources', 'sourcesLabel'],
    defaults: { sourcesLabel: 'Sign-ups' },
    reveal: 0.15,
    view: (p) => {
      const s = p.steps ?? []
      const first = s[0]?.value ?? 0
      const last = s[s.length - 1]?.value ?? 0
      let drop = { at: 0, share: 0 }
      for (let i = 1; i < s.length; i++) {
        const share = s[i - 1].value ? 1 - s[i].value / s[i - 1].value : 0
        if (share > drop.share) drop = { at: i, share }
      }
      return {
        heading: p.heading ?? '', subheading: p.subheading ?? '',
        steps: s,
        sources: p.sources ?? [],
        sourcesLabel: p.sourcesLabel ?? '',
        figures: [
          { id: 'top', label: s[0]?.label ?? 'Top', value: nf.format(first), note: 'entered the funnel' },
          { id: 'rate', label: 'Conversion', value: first ? `${((last / first) * 100).toFixed(1)}%` : '—', note: `reached ${s[s.length - 1]?.label ?? 'the end'}` },
          { id: 'drop', label: 'Biggest drop', value: `${Math.round(drop.share * 100)}%`, note: drop.at ? `${s[drop.at - 1].label} → ${s[drop.at].label}` : '' },
        ],
      }
    },
  })
}
