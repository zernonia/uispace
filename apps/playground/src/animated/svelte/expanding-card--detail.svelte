<script lang="ts">
  // Generated from the spec demo: edit registry spec, then run `pnpm generate`.
  import ExpandingCard from '@registry/svelte/expanding-card.svelte'
  import { useLog } from '../../components/svelte/log'
  import { dayTrips, mapTrips } from '../items'

  const log = useLog()

</script>

<ExpandingCard items={mapTrips} label={'Day trips'} onopenchange={(e) => log(`${e.open ? "Opened" : "Closed"} ${e.item.title}`)}>{#snippet detail(item)}<p>{item.text}</p><p>Leaves from Halden at 7:40, back by six. Bring a jumper.</p><button type="button" data-slot="button" data-variant="solid">Save a seat</button>{/snippet}</ExpandingCard>
