<script lang="ts">
  // Generated from the spec demo: edit registry spec, then run `pnpm generate`.
  import DashboardContributions from '@registry/svelte/dashboard-contributions.svelte'
  import { activity, languages } from '../items'


</script>

<DashboardContributions heading={'Contributions'} subheading={'Every day you shipped something.'} days={activity} languages={languages} />
