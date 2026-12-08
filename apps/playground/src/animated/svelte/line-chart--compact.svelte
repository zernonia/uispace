<script lang="ts">
  // Generated from the spec demo: edit registry spec, then run `pnpm generate`.
  import LineChart from '@registry/svelte/line-chart.svelte'
  import { visitors, shuffle } from '../items'

  let data = $state(visitors)
</script>

<div data-slot="stack">
  <LineChart data={data} format={{ notation: 'compact' }} />
  <div data-slot="controls"><button type="button" onclick={() => (data = shuffle(data))}>New data</button></div>
</div>
