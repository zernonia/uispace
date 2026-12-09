<script lang="ts">
  // Generated from the spec demo: edit registry spec, then run `pnpm generate`.
  import DashboardActivity from '@registry/svelte/dashboard-activity.svelte'
  import { activityFeed, incomingActivity } from '../items'


</script>

<DashboardActivity items={activityFeed} incoming={incomingActivity} />
