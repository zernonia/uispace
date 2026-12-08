<script lang="ts">
  // Generated from the spec demo: edit registry spec, then run `pnpm generate`.
  import BarChart from '@registry/svelte/bar-chart.svelte'
  import { monthly, shuffle } from '../items'

  let data = $state(monthly)
</script>

<div data-slot="stack">
  <BarChart data={data} format={{ style: 'currency', currency: 'USD', maximumFractionDigits: 0 }} />
  <div data-slot="controls"><button type="button" onclick={() => (data = shuffle(data))}>New data</button></div>
</div>
