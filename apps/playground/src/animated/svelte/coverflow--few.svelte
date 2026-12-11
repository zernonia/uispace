<script lang="ts">
  // Generated from the spec demo: edit registry spec, then run `pnpm generate`.
  import Coverflow from '@registry/svelte/coverflow.svelte'
  import { useLog } from '../../components/svelte/log'
  import { covers } from '../items'

  const log = useLog()

</script>

<Coverflow items={covers.slice(0, 3)} onchange={(e) => log(`Now showing ${e.item.title}`)} />
