// Traffic panel: visitors by day as stacked columns beside a ranked list with tabs (pages,
// sources, countries); switching tabs lets the bars ease to the new list.
import { store } from '../store'
import type { ChartSeries, ChartRow } from '../components/chart-kit'
import type { BarListItem } from '../components/bar-list'
export type { ChartSeries, ChartRow } from '../components/chart-kit'

export interface TrafficList { id: string; label: string; items: BarListItem[] }
type Options = { heading: string; subtitle?: string; series: ChartSeries[]; days: ChartRow[]; lists: TrafficList[] }

export function createDashboardTraffic(options: Options) {
  let lists = options.lists ?? []
  let active = lists[0]?.id ?? ''
  const total = (rows: ChartRow[]) => rows.reduce((n, r) => n + Object.values(r.values).reduce((a, b) => a + b, 0), 0)
  const view = () => ({
    tabs: lists.map((l) => ({ id: l.id, label: l.label, active: l.id === active })),
    items: (lists.find((l) => l.id === active) ?? lists[0])?.items ?? [],
    listLabel: (lists.find((l) => l.id === active) ?? lists[0])?.label ?? '',
  })
  const s = store({ heading: options.heading ?? '', subtitle: options.subtitle ?? '', series: options.series ?? [], days: options.days ?? [], visitors: total(options.days ?? []).toLocaleString(), ...view() })
  let root: HTMLElement | undefined
  const onKey = (e: KeyboardEvent) => {
    const tab = (e.target as HTMLElement).closest?.('[role="tab"]')
    if (!tab || !['ArrowRight', 'ArrowLeft', 'Home', 'End'].includes(e.key)) return
    e.preventDefault()
    const i = lists.findIndex((l) => l.id === active)
    const to = e.key === 'Home' ? 0 : e.key === 'End' ? lists.length - 1 : (i + (e.key === 'ArrowRight' ? 1 : -1) + lists.length) % lists.length
    api.select(lists[to].id)
    root?.querySelector<HTMLElement>(`[role="tab"][data-id="${lists[to].id}"]`)?.focus()
  }
  const api = {
    ...s,
    mount(el?: HTMLElement) {
      root = el
      el?.addEventListener('keydown', onKey)
    },
    setHeading: (v: string) => s.set({ heading: v ?? '' }),
    setSubtitle: (v: string | undefined) => s.set({ subtitle: v ?? '' }),
    setSeries: (v: ChartSeries[]) => s.set({ series: v ?? [] }),
    setDays: (v: ChartRow[]) => s.set({ days: v ?? [], visitors: total(v ?? []).toLocaleString() }),
    setLists(v: TrafficList[]) {
      lists = v ?? []
      if (!lists.some((l) => l.id === active)) active = lists[0]?.id ?? ''
      s.set(view())
    },
    select(id: string) {
      active = id
      s.set(view())
    },
    destroy() {
      root?.removeEventListener('keydown', onKey)
    },
  }
  return api
}
