/** @jsxImportSource react */
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { DataTable } from '@registry/react/data-table'
import { useLog } from '../../components/react/log'
import { tableColumns, tableRows } from '../items'

export function Example() {
  const log = useLog()
  return (
    <DataTable columns={tableColumns} rows={tableRows.slice(0, 3)} onSort={(e) => log(e.key ? `Sorted by ${e.key}, ${e.direction}` : 'Unsorted')} />
  )
}
