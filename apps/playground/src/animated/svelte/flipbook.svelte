<script lang="ts">
  // Generated from the spec demo: edit registry spec, then run `pnpm generate`.
  import Flipbook from '@registry/svelte/flipbook.svelte'
  import { useLog } from '../../components/svelte/log'
  import { northMagazine } from '../items'

  const log = useLog()

</script>

<Flipbook pages={northMagazine} page={3} label={'North, issue nine'} onpagechange={(e) => log(`Page ${e.page + 1}`)} />
