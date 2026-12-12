<script lang="ts">
  // Generated from the spec demo: edit registry spec, then run `pnpm generate`.
  import StoreLocator from '@registry/svelte/store-locator.svelte'
  import { useLog } from '../../components/svelte/log'
  import { coffeeStores } from '../items'

  const log = useLog()

</script>

<StoreLocator heading={'Find a café'} subheading={'Seven roasters across the city: search, or pick one on the map.'} stores={coffeeStores} onselect={(e) => log(`Store: ${e.id}`)} />
