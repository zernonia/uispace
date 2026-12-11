// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { DataTable } from '@registry/solid/data-table'
import { useLog } from '../../components/solid/log'
import { tableColumns, tableRows } from '../items'

export function Example() {
  const log = useLog()
  return (
    <DataTable columns={tableColumns.slice(0, 2)} rows={tableRows} onSort={(e) => log(e.key ? `Sorted by ${e.key}, ${e.direction}` : 'Unsorted')} />
  )
}
