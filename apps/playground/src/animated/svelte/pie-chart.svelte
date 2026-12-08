<script lang="ts">
  // Generated from the spec demo: edit registry spec, then run `pnpm generate`.
  import PieChart from '@registry/svelte/pie-chart.svelte'
  import { browsers, shuffle } from '../items'

  let data = $state(browsers)
</script>

<div data-slot="stack">
  <PieChart data={data} />
  <div data-slot="controls"><button type="button" onclick={() => (data = shuffle(data))}>New data</button></div>
</div>
