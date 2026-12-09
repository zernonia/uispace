<script lang="ts">
  // Generated from the spec demo: edit registry spec, then run `pnpm generate`.
  import ColorPalette from '@registry/svelte/color-palette.svelte'
  import { useLog } from '../../components/svelte/log'
  import { palette } from '../items'

  const log = useLog()

</script>

<ColorPalette colors={palette} heading={'Tidepool'} oncopy={(e) => log(`Copied ${e.value}`)} />
