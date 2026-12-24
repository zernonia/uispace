// Plan usage: a meter per limit that fills when it scrolls in, turning amber near the limit and
// red past it, with what is left and when it resets.
import { define } from '../define'

export interface Usage { id: string; label: string; used: number; limit: number; unit?: string }
type Options = { items: Usage[]; plan?: string; resets?: string; onUpgrade?: (e: Record<string, never>) => void }
const fmt = (n: number) => new Intl.NumberFormat(undefined, { notation: n >= 10000 ? 'compact' : 'standard', maximumFractionDigits: 1 }).format(n)

export function createUsageMeter(options: Options) {
  return define(options, {
    props: ['items', 'plan', 'resets'],
    defaults: { plan: 'Pro plan', resets: '' },
    reveal: 0.3,
    view: (p) => {
      const items = (p.items ?? []).map((u, i) => {
        const share = u.limit ? u.used / u.limit : 0
        return { ...u, i, unit: u.unit ?? '', pct: `${Math.min(100, share * 100).toFixed(1)}%`, level: share >= 1 ? 'over' : share >= 0.8 ? 'near' : 'ok',
          text: `${fmt(u.used)} / ${fmt(u.limit)}${u.unit ? ` ${u.unit}` : ''}`, left: share > 1 ? 'Over the limit' : share === 1 ? 'At the limit' : `${Math.round((1 - share) * 100)}% left` }
      })
      return { plan: p.plan ?? '', resets: p.resets ?? '', items, warn: items.some((u) => u.level !== 'ok') }
    },
    actions: ({ emit }) => ({
      upgrade() {
        emit('upgrade', {})
      },
    }),
  })
}
