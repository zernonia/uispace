<script lang="ts">
  // Generated from the spec demo: edit registry spec, then run `pnpm generate`.
  import AnalyticsMap from '@registry/svelte/analytics-map.svelte'
  import { useLog } from '../../components/svelte/log'
  import { worldLand, liveVisitors, visitorCountries, visitorDevices, visitorFigures } from '../items'

  const log = useLog()

</script>

<AnalyticsMap heading={'Who’s on the site'} subheading={'Live visitors, where they are and what they use.'} geo={worldLand} visitors={liveVisitors} countries={visitorCountries} devices={visitorDevices} figures={visitorFigures} onvisit={(e) => log(`Visitor in ${e.id}`)} />
