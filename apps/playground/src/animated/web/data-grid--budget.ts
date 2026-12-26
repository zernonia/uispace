// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineDataGrid, type DataGridElement } from '@registry/web/data-grid'
import { log } from '../../components/web/log'
import { orderColumns, manyOrders, budgetColumns, budgetRows } from '../items'

export function mount(root: HTMLElement) {
  defineDataGrid()

  const el = document.createElement('us-data-grid') as DataGridElement
  const apply = () => {
    el.columns = budgetColumns
    el.rows = budgetRows
    el.label = 'Budget'
    el.height = 260
  }
  apply()

  el.addEventListener('rowschange', (event) => {
    const e = (event as CustomEvent).detail
    log(root, `${e.changes.length} changed: ${e.changes[0].column} is now ${e.changes[0].to}`)
  })
  el.addEventListener('sort', (event) => {
    const e = (event as CustomEvent).detail
    log(root, e.column ? `Sorted by ${e.column}, ${e.direction}` : 'Back to the first order')
  })
  root.append(el)
}
