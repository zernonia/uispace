<script lang="ts">
  // Generated from the spec demo: edit registry spec, then run `pnpm generate`.
  import QuakeWatch from '@registry/svelte/quake-watch.svelte'
  import { useLog } from '../../components/svelte/log'
  import { quakes } from '../items'

  const log = useLog()

</script>

<QuakeWatch heading={'Earthquakes this month'} subheading={'Magnitude 4.5 and up, along the plate edges.'} points={quakes} onfilter={(e) => log(`Magnitude ${e.minimum}+`)} />
