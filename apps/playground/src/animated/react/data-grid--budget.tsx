/** @jsxImportSource react */
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { DataGrid } from '@registry/react/data-grid'
import { useLog } from '../../components/react/log'
import { orderColumns, manyOrders, budgetColumns, budgetRows } from '../items'

export function Example() {
  const log = useLog()
  return (
    <DataGrid columns={budgetColumns} rows={budgetRows} label={'Budget'} height={260} onRowsChange={(e) => log(`${e.changes.length} changed: ${e.changes[0].column} is now ${e.changes[0].to}`)} onSort={(e) => log(e.column ? `Sorted by ${e.column}, ${e.direction}` : 'Back to the first order')} />
  )
}
