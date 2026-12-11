<script lang="ts">
  // Generated from the spec demo: edit registry spec, then run `pnpm generate`.
  import ColorPalette from '@registry/svelte/color-palette.svelte'
  import { useLog } from '../../components/svelte/log'
  import { palette, paletteGraphite } from '../items'

  const log = useLog()

</script>

<ColorPalette colors={paletteGraphite} heading={'Graphite'} oncopy={(e) => log(`Copied ${e.value}`)} />
