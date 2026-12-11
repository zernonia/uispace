<script lang="ts">
  // Generated from the spec demo: edit registry spec, then run `pnpm generate`.
  import SortableList from '@registry/svelte/sortable-list.svelte'
  import { useLog } from '../../components/svelte/log'
  import { tracksList } from '../items'

  const log = useLog()

</script>

<SortableList items={tracksList.slice(0, 3)} onreorder={(e) => log(`Moved ${e.item.label} to ${e.to + 1}`)} />
