// A customer story: the quote, who said it, and the results as figures that count up when the
// section scrolls in.
import { define } from '../define'

export interface CaseMetric { id: string; value: number; prefix?: string; suffix?: string; label: string }
type Options = { company: string; quote: string; author: string; byline?: string; metrics: CaseMetric[]; hue?: number; link?: string; onRead?: (e: Record<string, never>) => void }

export function createCaseStudy(options: Options) {
  return define(options, {
    props: ['company', 'quote', 'author', 'byline', 'metrics', 'hue', 'link'],
    defaults: { byline: '', hue: 250, link: 'Read the story' },
    reveal: 0.3,
    view: (p) => ({
      company: p.company ?? '', quote: p.quote ?? '', author: p.author ?? '', byline: p.byline ?? '', hue: p.hue ?? 250, link: p.link ?? '',
      mark: (p.company ?? '?').slice(0, 1).toUpperCase(),
      initials: (p.author ?? '').split(/\s+/).map((w) => w[0]).join('').slice(0, 2),
      metrics: (p.metrics ?? []).map((m, i) => ({ ...m, i, prefix: m.prefix ?? '', suffix: m.suffix ?? '', n: Math.round(m.value), spoken: `${m.prefix ?? ''}${m.value}${m.suffix ?? ''} ${m.label}` })),
    }),
    actions: (ctx) => ({
      read() {
        ctx.emit('read', {})
      },
    }),
  })
}
