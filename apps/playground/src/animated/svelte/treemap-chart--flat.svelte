<script lang="ts">
  // Generated from the spec demo: edit registry spec, then run `pnpm generate`.
  import TreemapChart from '@registry/svelte/treemap-chart.svelte'
  import { bundleTree, shuffleTree, kilobytes, browsers } from '../items'

  let data = $state(browsers)
</script>

<div class="demo-scene scene-chart">
  <div class="scene-chart-head"><span><small>Browsers</small><b>11,820</b></span><span class="scene-range">Sessions, May</span></div>
  <div data-slot="stack">
    <TreemapChart data={data} label={'Browsers'} />
    <div data-slot="controls"><button type="button" onclick={() => (data = shuffleTree(data))}>New data</button></div>
  </div>
</div>
