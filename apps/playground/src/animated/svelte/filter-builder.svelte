<script lang="ts">
  // Generated from the spec demo: edit registry spec, then run `pnpm generate`.
  import FilterBuilder from '@registry/svelte/filter-builder.svelte'
  import { useLog } from '../../components/svelte/log'
  import { filterFields, filterStart } from '../items'

  const log = useLog()

</script>

<FilterBuilder fields={filterFields} value={filterStart} onvaluechange={(e) => log(`${e.count} rules, joined by ${e.value.join}`)} />
