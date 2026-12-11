<script lang="ts">
  // Generated from the spec demo: edit registry spec, then run `pnpm generate`.
  import Kanban from '@registry/svelte/kanban.svelte'
  import { useLog } from '../../components/svelte/log'
  import { kanbanColumns } from '../items'

  const log = useLog()

</script>

<Kanban columns={kanbanColumns.slice(0, 2)} onmove={(e) => log(`${e.card.title} → ${e.to}`)} />
