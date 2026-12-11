<script lang="ts">
  // Generated from the spec demo: edit registry spec, then run `pnpm generate`.
  import DataTable from '@registry/svelte/data-table.svelte'
  import { useLog } from '../../components/svelte/log'
  import { tableColumns, tableRows } from '../items'

  const log = useLog()

</script>

<DataTable columns={tableColumns.slice(0, 2)} rows={tableRows} onsort={(e) => log(e.key ? `Sorted by ${e.key}, ${e.direction}` : 'Unsorted')} />
