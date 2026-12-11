<script lang="ts">
  // Generated from the spec demo: edit registry spec, then run `pnpm generate`.
  import DashboardFunnel from '@registry/svelte/dashboard-funnel.svelte'
  import { signupFunnel, signupSources } from '../items'


</script>

<DashboardFunnel heading={'From visit to paid'} subheading={'Where people come from, and where they leave.'} steps={signupFunnel} sources={signupSources} />
