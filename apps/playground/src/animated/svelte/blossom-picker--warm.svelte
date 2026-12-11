<script lang="ts">
  // Generated from the spec demo: edit registry spec, then run `pnpm generate`.
  import BlossomPicker from '@registry/svelte/blossom-picker.svelte'
  import { useLog } from '../../components/svelte/log'

  const log = useLog()

</script>

<BlossomPicker hues={[0, 12, 24, 36, 48, 60, 72, 84, 340, 320, 300, 350]} pastels={[20, 50, 80, 10]} onchange={(e) => log(`${e.hex} (petal ${e.index}, shade ${e.shade})`)} />
