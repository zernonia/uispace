<script lang="ts">
  // Generated from the spec demo: edit registry spec, then run `pnpm generate`.
  import ToggleGroup from '@registry/svelte/toggle-group.svelte'
  import { useLog } from '../../components/svelte/log'
  import { alignOptions } from '../items'

  const log = useLog()

</script>

<ToggleGroup items={alignOptions} multiple={true} onvaluechange={(e) => log(`Aligned ${e.value.join(', ')}`)} />
