<script lang="ts">
  // Generated from the spec demo: edit registry spec, then run `pnpm generate`.
  import ApiExplorer from '@registry/svelte/api-explorer.svelte'
  import { useLog } from '../../components/svelte/log'
  import { endpoints } from '../items'

  const log = useLog()

</script>

<ApiExplorer heading={'Try the API'} subheading={'Real requests, fake data.'} endpoints={endpoints} onsend={(e) => log(`Sent ${e.id}`)} />
