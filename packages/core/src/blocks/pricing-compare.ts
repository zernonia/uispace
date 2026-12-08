// Pricing comparison: plans across the top, features down the side, ticks and values in the
// cells; the column under the pointer lights up.
import { store } from '../store'

export interface CompareRow { feature: string; values: (boolean | string)[] }
type Options = { title: string; plans: string[]; rows: CompareRow[]; highlight?: number }

export function createPricingCompare(options: Options) {
  let plans = options.plans ?? []
  let rows = options.rows ?? []
  let hover = -1
  const highlight = options.highlight ?? 1
  const build = () => ({
    heads: plans.map((name, i) => ({ id: name, name, index: i, featured: i === highlight, hot: i === hover })),
    rows: rows.map((r, ri) => ({ id: `${ri}-${r.feature}`, feature: r.feature, cells: r.values.map((v, i) => ({ id: `${i}`, index: i, yes: v === true, no: v === false, text: typeof v === 'string' ? v : '', hot: i === hover, featured: i === highlight, label: v === true ? 'Included' : v === false ? 'Not included' : String(v) })) })),
  })
  const s = store({ title: options.title ?? '', ...build() })
  let root: HTMLElement | undefined
  const point = (i: number) => {
    if (i === hover) return
    hover = i
    s.set(build())
  }
  const onOver = (e: PointerEvent) => {
    const cell = (e.target as Element).closest<HTMLElement>('[data-col]')
    point(cell ? Number(cell.dataset.col) : -1)
  }
  const onLeave = () => point(-1)
  return {
    ...s,
    mount(el?: HTMLElement) {
      root = el
      el?.addEventListener('pointerover', onOver)
      el?.addEventListener('pointerleave', onLeave)
    },
    setTitle: (v: string) => s.set({ title: v ?? '' }),
    setPlans(v: string[]) {
      plans = v ?? []
      s.set(build())
    },
    setRows(v: CompareRow[]) {
      rows = v ?? []
      s.set(build())
    },
    point,
    destroy() {
      root?.removeEventListener('pointerover', onOver)
      root?.removeEventListener('pointerleave', onLeave)
    },
  }
}
