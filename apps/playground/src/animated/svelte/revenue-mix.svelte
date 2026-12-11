<script lang="ts">
  // Generated from the spec demo: edit registry spec, then run `pnpm generate`.
  import RevenueMix from '@registry/svelte/revenue-mix.svelte'
  import { useLog } from '../../components/svelte/log'
  import { mixViews } from '../items'

  const log = useLog()

</script>

<RevenueMix heading={'Where the money comes from'} subheading={'Switch between products and regions.'} views={mixViews} onviewchange={(e) => log(`View: ${e.view}`)} />
