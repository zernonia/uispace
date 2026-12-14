<script lang="ts">
  // Generated from the spec demo: edit registry spec, then run `pnpm generate`.
  import Kanban from '@registry/svelte/kanban.svelte'
  import { useLog } from '../../components/svelte/log'
  import { kanbanColumns } from '../items'

  const log = useLog()

</script>

<Kanban columns={kanbanColumns} onmove={(e) => log(`${e.card.title} → ${e.to}`)}>{#snippet card(item)}<span data-slot="kanban-card-title">{item.title}</span><span class="kanban-own-meta"><i>{item.tag}</i>#{item.id}</span>{/snippet}{#snippet header(item)}<b class="kanban-own-head">{item.title}</b><span data-slot="kanban-count">{item.cards.length}</span>{/snippet}</Kanban>
