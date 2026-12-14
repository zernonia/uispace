// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineDataTable, type DataTableElement } from '@registry/web/data-table'
import { log } from '../../components/web/log'
import { tableColumns, tableRows } from '../items'

export function mount(root: HTMLElement) {
  defineDataTable()

  const el = document.createElement('us-data-table') as DataTableElement
  const apply = () => {
    el.columns = tableColumns
    el.rows = tableRows.slice(0, 3)
  }
  apply()

  el.addEventListener('sort', (event) => {
    const e = (event as CustomEvent).detail
    log(root, e.key ? `Sorted by ${e.key}, ${e.direction}` : 'Unsorted')
  })
  root.append(el)
}
