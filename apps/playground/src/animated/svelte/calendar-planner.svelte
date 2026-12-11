<script lang="ts">
  // Generated from the spec demo: edit registry spec, then run `pnpm generate`.
  import CalendarPlanner from '@registry/svelte/calendar-planner.svelte'
  import { useLog } from '../../components/svelte/log'
  import { plannerDays } from '../items'

  const log = useLog()

</script>

<CalendarPlanner heading={'Your week'} subheading={'Pick a day to see what is on.'} days={plannerDays} value={'2026-12-15'} onselect={(e) => log(`Day: ${e.date}`)} />
