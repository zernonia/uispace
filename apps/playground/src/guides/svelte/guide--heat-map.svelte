<script lang="ts">
  import { onMount } from 'svelte'
  import HeatmapMap from '@registry/svelte/heatmap-map.svelte'
  import { loadQuakes, magnitude } from '../shared/quakes'

  let points = $state.raw<Awaited<ReturnType<typeof loadQuakes>>>([])
  let error = $state('')
  onMount(() => {
    loadQuakes().then((all) => (points = all), (e) => (error = e.message))
  })
</script>

<div class="quakes">
  <HeatmapMap {points} label="Earthquakes" format={magnitude} />
  {#if error}<p role="alert">{error}</p>{/if}
</div>
