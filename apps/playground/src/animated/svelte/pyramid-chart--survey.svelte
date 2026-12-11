<script lang="ts">
  // Generated from the spec demo: edit registry spec, then run `pnpm generate`.
  import PyramidChart from '@registry/svelte/pyramid-chart.svelte'
  import { populationRows, shufflePairs, surveyRows } from '../items'

  let data = $state(surveyRows)
</script>

<div class="demo-scene scene-chart">
  <div class="scene-chart-head"><span><small>How do you rate us?</small><b>277 agree</b></span><span class="scene-range">Survey, 388 answers</span></div>
  <div data-slot="stack">
    <PyramidChart data={data} left={'Disagree'} right={'Agree'} />
    <div data-slot="controls"><button type="button" onclick={() => (data = shufflePairs(data))}>New data</button></div>
  </div>
</div>
