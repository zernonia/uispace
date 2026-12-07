<script lang="ts">
  // Generated from the spec demo: edit registry spec, then run `pnpm generate`.
  import TodoCheck from '@registry/svelte/todo-check.svelte'
  import { useLog } from '../../components/svelte/log'
  import { todos } from '../items'

  const log = useLog()

</script>

<TodoCheck items={todos} ontoggle={(e) => log(`${e.item.label}: ${e.done ? 'done' : 'to do'}`)} />
