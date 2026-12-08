<script lang="ts">
  // Generated from the spec demo: edit registry spec, then run `pnpm generate`.
  import PinList from '@registry/svelte/pin-list.svelte'
  import { useLog } from '../../components/svelte/log'
  import { pinItems } from '../items'

  const log = useLog()

</script>

<PinList items={pinItems} onpinchange={(e) => log(`${e.pinned ? 'Pinned' : 'Unpinned'} ${e.item.title}`)} />
