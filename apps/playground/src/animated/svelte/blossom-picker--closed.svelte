<script lang="ts">
  // Generated from the spec demo: edit registry spec, then run `pnpm generate`.
  import BlossomPicker from '@registry/svelte/blossom-picker.svelte'
  import { useLog } from '../../components/svelte/log'

  const log = useLog()

</script>

<BlossomPicker closed={true} onchange={(e) => log(`${e.hex} (petal ${e.index}, shade ${e.shade})`)} />
