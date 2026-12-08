<script lang="ts">
  // Generated from the spec demo: edit registry spec, then run `pnpm generate`.
  import GaugeChart from '@registry/svelte/gauge-chart.svelte'
  import { gaugeZones, nextScore } from '../items'

  let value = $state(72)
</script>

<div data-slot="stack">
  <GaugeChart value={value} label={'Health score'} zones={gaugeZones} />
  <div data-slot="controls"><button type="button" onclick={() => (value = nextScore(value))}>New value</button></div>
</div>
