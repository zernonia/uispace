<script lang="ts">
  // Generated from the spec demo: edit registry spec, then run `pnpm generate`.
  import ExpandingCard from '@registry/svelte/expanding-card.svelte'
  import { useLog } from '../../components/svelte/log'
  import { dayTrips } from '../items'

  const log = useLog()

</script>

<ExpandingCard items={dayTrips} label={'Day trips'} onopenchange={(e) => log(`${e.open ? "Opened" : "Closed"} ${e.item.title}`)} />
