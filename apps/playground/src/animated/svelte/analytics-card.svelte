<script lang="ts">
  // Generated from the spec demo: edit registry spec, then run `pnpm generate`.
  import AnalyticsCard from '@registry/svelte/analytics-card.svelte'
  import { worldLand, liveVisitors } from '../items'


</script>

<AnalyticsCard label={'Active users'} value={12480} previous={11206} period={'last week'} geo={worldLand} points={liveVisitors} />
