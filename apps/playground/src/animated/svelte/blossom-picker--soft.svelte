<script lang="ts">
  // Generated from the spec demo: edit registry spec, then run `pnpm generate`.
  import BlossomPicker from '@registry/svelte/blossom-picker.svelte'
  import { useLog } from '../../components/svelte/log'

  const log = useLog()

</script>

<BlossomPicker selected={15} shade={64} onchange={(e) => log(`${e.hex} (petal ${e.index}, shade ${e.shade})`)} />
