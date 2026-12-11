<script lang="ts">
  // Generated from the spec demo: edit registry spec, then run `pnpm generate`.
  import HabitTracker from '@registry/svelte/habit-tracker.svelte'
  import { useLog } from '../../components/svelte/log'
  import { habits } from '../items'

  const log = useLog()

</script>

<HabitTracker heading={'This week'} subheading={'Small things, every day.'} habits={habits} ontoggle={(e) => log(`${e.id} day ${e.day}: ${e.done}`)} />
