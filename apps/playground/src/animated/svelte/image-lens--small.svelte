<script lang="ts">
  // Generated from the spec demo: edit registry spec, then run `pnpm generate`.
  import ImageLens from '@registry/svelte/image-lens.svelte'
  import { useLog } from '../../components/svelte/log'
  import { lensPhoto, lensLarge, lensMap, lensMapLarge } from '../items'

  const log = useLog()

</script>

<ImageLens src={lensMap} large={lensMapLarge} alt={'City lights from orbit'} size={110} zoom={4} onzoomchange={(e) => log(`${e.zoom}× closer`)} />
