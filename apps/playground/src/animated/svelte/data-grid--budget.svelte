<script lang="ts">
  // Generated from the spec demo: edit registry spec, then run `pnpm generate`.
  import DataGrid from '@registry/svelte/data-grid.svelte'
  import { useLog } from '../../components/svelte/log'
  import { orderColumns, manyOrders, budgetColumns, budgetRows } from '../items'

  const log = useLog()

</script>

<DataGrid columns={budgetColumns} rows={budgetRows} label={'Budget'} height={260} onrowschange={(e) => log(`${e.changes.length} changed: ${e.changes[0].column} is now ${e.changes[0].to}`)} onsort={(e) => log(e.column ? `Sorted by ${e.column}, ${e.direction}` : 'Back to the first order')} />
