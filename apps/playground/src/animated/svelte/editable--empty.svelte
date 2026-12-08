<script lang="ts">
  // Generated from the spec demo: edit registry spec, then run `pnpm generate`.
  import Editable from '@registry/svelte/editable.svelte'
  import { useLog } from '../../components/svelte/log'

  const log = useLog()

</script>

<Editable value={''} placeholder={'Name this board'} onvaluechange={(e) => log(`Renamed to “${e.value}”`)} />
