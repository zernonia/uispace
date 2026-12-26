<script lang="ts">
  // Generated from the spec demo: edit registry spec, then run `pnpm generate`.
  import FilterBuilder from '@registry/svelte/filter-builder.svelte'
  import { useLog } from '../../components/svelte/log'
  import { filterFields, filterStart, filterFlat } from '../items'

  const log = useLog()

</script>

<FilterBuilder fields={filterFields} value={filterFlat} depth={1} onvaluechange={(e) => log(`${e.count} rules, joined by ${e.value.join}`)} />
