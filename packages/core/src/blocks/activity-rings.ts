// Activity rings: move, exercise and stand as radial bars, with a sparkline of each over the
// week; pick a day to see it.
import { define } from '../define'
import type { RadialDatum } from '../components/radial-bar-chart'
export type { RadialDatum }

export interface RingDay { id: string; label: string; rings: RadialDatum[] }
type Options = { heading?: string; subheading?: string; days: RingDay[]; day?: string; onDayChange?: (e: { id: string }) => void }

export function createActivityRings(options: Options) {
  let memo = { key: null as unknown, trends: [] as { id: string; label: string; data: number[]; text: string }[] }
  return define(options, {
    props: ['heading', 'subheading', 'days', 'day'],
    local: { day: '' },
    reveal: 0.15,
    view: (p, l) => {
      const days = p.days ?? []
      const d = days.find((x) => x.id === (l.day || p.day)) ?? days[days.length - 1]
      if (memo.key !== days) memo = { key: days, trends: (days[0]?.rings ?? []).map((r, i) => ({ id: r.label, label: r.label, data: days.map((x) => x.rings[i]?.value ?? 0), text: '' })) }
      return {
        heading: p.heading ?? '', subheading: p.subheading ?? '',
        tabs: days.map((x) => ({ id: x.id, label: x.label })),
        dayId: d?.id ?? '',
        rings: d?.rings ?? [],
        trends: memo.trends.map((t, i) => ({ ...t, text: `${d?.rings[i]?.value ?? 0} / ${d?.rings[i]?.max ?? 100}` })),
        closed: `${(d?.rings ?? []).filter((r) => r.value >= (r.max ?? 100)).length} of ${(d?.rings ?? []).length} rings closed`,
      }
    },
    actions: (ctx) => ({
      pick(id: string) { if (id !== ctx.local().day) { ctx.update({ day: id }); ctx.emit('dayChange', { id }) } },
    }),
  })
}
