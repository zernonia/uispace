<script lang="ts">
  // Generated from the spec demo: edit registry spec, then run `pnpm generate`.
  import RangeAreaChart from '@registry/svelte/range-area-chart.svelte'
  import { temperatures, celsius, shuffleRanges, bandOnly } from '../items'

  let data = $state(bandOnly)
</script>

<div class="demo-scene scene-chart">
  <div class="scene-chart-head"><span><small>Lisbon, daily range</small><b>8° – 28°</b></span><span class="scene-range">Lows and highs</span></div>
  <div data-slot="stack">
    <RangeAreaChart data={data} label={'Average'} format={celsius} />
    <div data-slot="controls"><button type="button" onclick={() => (data = shuffleRanges(data))}>New data</button></div>
  </div>
</div>
