<script lang="ts">
  // Generated from the spec demo: edit registry spec, then run `pnpm generate`.
  import ActivityRings from '@registry/svelte/activity-rings.svelte'
  import { useLog } from '../../components/svelte/log'
  import { ringDays } from '../items'

  const log = useLog()

</script>

<ActivityRings heading={'Close your rings'} subheading={'Move, exercise, stand.'} days={ringDays} ondaychange={(e) => log(`Day ${e.id}`)} />
