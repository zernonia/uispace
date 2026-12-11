<script lang="ts">
  // Generated from the spec demo: edit registry spec, then run `pnpm generate`.
  import KanbanBoard from '@registry/svelte/kanban-board.svelte'
  import { useLog } from '../../components/svelte/log'
  import { kanbanColumns, boardPeople } from '../items'

  const log = useLog()

</script>

<KanbanBoard heading={'Sprint 14'} subheading={'Drag cards between columns.'} columns={kanbanColumns} people={boardPeople} onmove={(e) => log(`${e.card}: ${e.from} → ${e.to}`)} />
