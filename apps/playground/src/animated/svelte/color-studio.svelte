<script lang="ts">
  // Generated from the spec demo: edit registry spec, then run `pnpm generate`.
  import ColorStudio from '@registry/svelte/color-studio.svelte'
  import { useLog } from '../../components/svelte/log'
  import { studioColors } from '../items'

  const log = useLog()

</script>

<ColorStudio heading={'Colour studio'} subheading={'Bloom, shade, keep.'} colors={studioColors} onadd={(e) => log(`Added ${e.value}`)} />
