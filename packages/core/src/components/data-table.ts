// Data table: columns and rows, sortable by any sortable column (click again to reverse,
// a third time to clear). Rows glide to their new places on every sort.
import { animate } from 'animejs'
import { store } from '../store'
import { timing } from '../motion'

export interface TableColumn { key: string; label: string; sortable?: boolean; align?: 'start' | 'end' }
export type TableRow = { id: string } & Record<string, string | number>
export interface TableCell { key: string; text: string; align: 'start' | 'end' }
export interface TableHead { key: string; label: string; sortable: boolean; align: 'start' | 'end'; sort: 'ascending' | 'descending' | 'none' }
export interface TableLine { id: string; cells: TableCell[] }

const SPRING = { type: 'spring', stiffness: 340, damping: 32 } as const

export function createDataTable(options: { columns: TableColumn[]; rows: TableRow[]; onSort?: (e: { key: string | null; direction: 'ascending' | 'descending' | null }) => void }) {
  let opts = options
  let columns = options.columns ?? []
  let rows = options.rows ?? []
  let sort: { key: string; dir: 'ascending' | 'descending' } | null = null
  let root: HTMLElement | undefined
  let sizes: ResizeObserver | undefined
  // A table wider than its box scrolls inside it. Safari gives such a box no place in the Tab
  // order, so it gets one, with a name; a table that fits stays out of the way.
  const reach = () => {
    if (!root) return
    const wide = root.scrollWidth > root.clientWidth + 1
    if (wide === root.hasAttribute('tabindex')) return
    if (wide) {
      root.tabIndex = 0
      root.setAttribute('role', 'region')
      root.setAttribute('aria-label', `Table: ${columns.map((c) => c.label).join(', ')}`)
    } else for (const a of ['tabindex', 'role', 'aria-label']) root.removeAttribute(a)
  }
  // Safari doesn't scroll a focused box with the arrow keys, so the table does it itself.
  const onKey = (e: KeyboardEvent) => {
    if (e.target !== root || !root!.hasAttribute('tabindex') || e.altKey || e.ctrlKey || e.metaKey || e.shiftKey) return
    const by = e.key === 'ArrowRight' ? 40 : e.key === 'ArrowLeft' ? -40 : 0
    if (!by) return
    e.preventDefault()
    root!.scrollBy({ left: by })
  }
  const build = () => {
    const heads: TableHead[] = columns.map((c) => ({ key: c.key, label: c.label, sortable: !!c.sortable, align: c.align ?? 'start', sort: sort?.key === c.key ? sort.dir : 'none' }))
    const list = [...rows]
    if (sort) {
      const { key, dir } = sort
      const k = dir === 'ascending' ? 1 : -1
      list.sort((a, b) => {
        const x = a[key]
        const y = b[key]
        return (typeof x === 'number' && typeof y === 'number' ? x - y : String(x).localeCompare(String(y), undefined, { numeric: true })) * k
      })
    }
    const lines: TableLine[] = list.map((r) => ({ id: r.id, cells: columns.map((c) => ({ key: c.key, text: String(r[c.key] ?? ''), align: c.align ?? 'start' })) }))
    return { heads, lines }
  }
  const s = store(build())
  // FLIP: remember where each row was, let the framework re-render, then spring from there.
  const glide = (change: () => void) => {
    const before = new Map<string, number>()
    root?.querySelectorAll<HTMLElement>('tbody tr[data-id]').forEach((r) => before.set(r.dataset.id!, r.getBoundingClientRect().top))
    change()
    if (!root || matchMedia('(prefers-reduced-motion: reduce)').matches) return
    requestAnimationFrame(() => {
      root?.querySelectorAll<HTMLElement>('tbody tr[data-id]').forEach((r) => {
        const was = before.get(r.dataset.id!)
        if (was === undefined) return
        const dy = was - r.getBoundingClientRect().top
        if (Math.abs(dy) > 0.5) animate(r, { translateY: [dy, 0], ...timing(SPRING, r), onComplete: () => r.style.removeProperty('transform') })
      })
    })
  }
  return {
    ...s,
    mount(el?: HTMLElement) {
      root = el
      if (!el) return
      sizes = new ResizeObserver(reach)
      sizes.observe(el)
      const table = el.querySelector('table')
      if (table) sizes.observe(table)
      el.addEventListener('keydown', onKey)
    },
    setOptions(next: { onSort?: (e: { key: string | null; direction: 'ascending' | 'descending' | null }) => void }) {
      opts = { ...opts, ...next }
    },
    setColumns(next: TableColumn[]) {
      columns = next ?? []
      s.set(build())
    },
    setRows(next: TableRow[]) {
      rows = next ?? []
      glide(() => s.set(build()))
    },
    sort(key: string) {
      sort = sort?.key !== key ? { key, dir: 'ascending' } : sort.dir === 'ascending' ? { key, dir: 'descending' } : null
      glide(() => s.set(build()))
      opts.onSort?.({ key: sort?.key ?? null, direction: sort?.dir ?? null })
    },
    destroy() {
      sizes?.disconnect()
      root?.removeEventListener('keydown', onKey)
    },
  }
}
