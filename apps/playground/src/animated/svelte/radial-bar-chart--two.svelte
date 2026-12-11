<script lang="ts">
  // Generated from the spec demo: edit registry spec, then run `pnpm generate`.
  import RadialBarChart from '@registry/svelte/radial-bar-chart.svelte'
  import { goals, shuffleGoals } from '../items'

  let data = $state(goals.slice(0, 2))
</script>

<div class="demo-scene scene-chart scene-chart-narrow">
  <div class="scene-chart-head"><span><small>Quarterly goals</small><b>3 of 4</b></span><span class="scene-range">On track</span></div>
  <div data-slot="stack">
    <RadialBarChart data={data} label={'On track'} />
    <div data-slot="controls"><button type="button" onclick={() => (data = shuffleGoals(data))}>New data</button></div>
  </div>
</div>
