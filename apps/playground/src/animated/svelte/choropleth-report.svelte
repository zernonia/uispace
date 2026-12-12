<script lang="ts">
  // Generated from the spec demo: edit registry spec, then run `pnpm generate`.
  import ChoroplethReport from '@registry/svelte/choropleth-report.svelte'
  import { useLog } from '../../components/svelte/log'
  import { worldAtlas, countryMetrics } from '../items'

  const log = useLog()

</script>

<ChoroplethReport heading={'Where the sales come from'} subheading={'Switch the metric: the map and the ranking follow.'} geo={worldAtlas} metrics={countryMetrics} onmetricchange={(e) => log(`Metric: ${e.id}`)} />
