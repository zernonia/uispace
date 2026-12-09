// A stat card: a figure, its change against the last period (green or red by whether up is
// good), and a sparkline that draws itself in.
import { define } from '../define'

type Options = { label: string; value: number; previous?: number; format?: 'number' | 'currency' | 'percent'; currency?: string; points?: number[]; better?: 'up' | 'down'; period?: string }

export function createStatCard(options: Options) {
  return define(options, {
    props: ['label', 'value', 'previous', 'format', 'currency', 'points', 'better', 'period'],
    defaults: { format: 'number', currency: 'USD', better: 'up', period: 'vs last month' },
    reveal: 0.3,
    view: (p) => {
      const fmt = (n: number) =>
        p.format === 'currency' ? new Intl.NumberFormat(undefined, { style: 'currency', currency: p.currency ?? 'USD', maximumFractionDigits: 0 }).format(n)
        : p.format === 'percent' ? `${n.toFixed(1)}%`
        : new Intl.NumberFormat().format(n)
      const change = p.previous ? ((p.value - p.previous) / Math.abs(p.previous)) * 100 : 0
      const up = change >= 0
      const good = (up ? 'up' : 'down') === (p.better ?? 'up')
      const pts = p.points?.length ? p.points : [p.previous ?? p.value, p.value]
      const lo = Math.min(...pts), hi = Math.max(...pts)
      const xy = pts.map((v, i) => [(i / Math.max(1, pts.length - 1)) * 100, 36 - ((v - lo) / (hi - lo || 1)) * 32])
      const line = xy.map(([x, y], i) => `${i ? 'L' : 'M'}${x.toFixed(1)} ${y.toFixed(1)}`).join(' ')
      return {
        label: p.label ?? '',
        display: fmt(p.value ?? 0),
        delta: p.previous ? `${up ? '+' : '−'}${Math.abs(change).toFixed(1)}%` : '',
        deltaText: p.previous ? `${up ? 'Up' : 'Down'} ${Math.abs(change).toFixed(1)}% ${p.period ?? ''}` : '',
        period: p.period ?? '',
        tone: p.previous ? (good ? 'good' : 'bad') : 'flat',
        dir: up ? 'up' : 'down',
        line,
        area: `${line} L100 40 L0 40 Z`,
      }
    },
  })
}
