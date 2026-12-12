<script lang="ts">
  // Generated from the spec demo: edit registry spec, then run `pnpm generate`.
  import LogisticsNetwork from '@registry/svelte/logistics-network.svelte'
  import { usLand, usHubs, usLanes, networkFigures } from '../items'


</script>

<LogisticsNetwork heading={'Freight network'} subheading={'Shipments between our hubs this week.'} geo={usLand} hubs={usHubs} lanes={usLanes} figures={networkFigures} />
