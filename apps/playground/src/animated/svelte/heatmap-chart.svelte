<script lang="ts">
  // Generated from the spec demo: edit registry spec, then run `pnpm generate`.
  import HeatmapChart from '@registry/svelte/heatmap-chart.svelte'
  import { activity } from '../items'


</script>

<HeatmapChart data={activity} unit={'commits'} />
