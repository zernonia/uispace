<script lang="ts">
  // Generated from the spec demo: edit registry spec, then run `pnpm generate`.
  import GaugeChart from '@registry/svelte/gauge-chart.svelte'
  import { gaugeZones, nextScore, latencyZones } from '../items'

  let value = $state(182)
</script>

<div class="demo-scene scene-chart scene-chart-gauge">
  <div class="scene-chart-head"><span><small>API gateway</small><b>Latency</b></span><span class="scene-range">Updated 1m ago</span></div>
  <div data-slot="stack">
    <GaugeChart value={value} label={'Latency, ms'} zones={latencyZones} max={400} />
    <div data-slot="controls"><button type="button" onclick={() => (value = nextScore(value))}>New value</button></div>
  </div>
</div>
