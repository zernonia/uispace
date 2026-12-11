<script lang="ts">
  // Generated from the spec demo: edit registry spec, then run `pnpm generate`.
  import FocusSession from '@registry/svelte/focus-session.svelte'
  import { useLog } from '../../components/svelte/log'
  import { todos } from '../items'

  const log = useLog()

</script>

<FocusSession heading={'Deep work'} subheading={'One timer, one list.'} tasks={todos} minutes={25} onsession={(e) => log(`${e.sessions} sessions`)} />
