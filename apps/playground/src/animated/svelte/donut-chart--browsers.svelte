<script lang="ts">
  // Generated from the spec demo: edit registry spec, then run `pnpm generate`.
  import DonutChart from '@registry/svelte/donut-chart.svelte'
  import { traffic, browsers } from '../items'


</script>

<div class="demo-scene scene-chart scene-chart-narrow">
  <div class="scene-chart-head"><span><small>Traffic sources</small><b>9,640</b></span><em class="scene-delta">↑ 3.2%</em><span class="scene-range">This week</span></div>
  <DonutChart data={browsers} label={'Visitors'} />
</div>
