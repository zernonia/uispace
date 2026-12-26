<script lang="ts">
  // Generated from the spec demo: edit registry spec, then run `pnpm generate`.
  import ImageLens from '@registry/svelte/image-lens.svelte'
  import { useLog } from '../../components/svelte/log'
  import { lensPhoto, lensLarge } from '../items'

  const log = useLog()

</script>

<ImageLens src={lensPhoto} large={lensLarge} alt={'A pair of red running shoes'} onzoomchange={(e) => log(`${e.zoom}× closer`)} />
