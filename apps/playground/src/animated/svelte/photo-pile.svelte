<script lang="ts">
  // Generated from the spec demo: edit registry spec, then run `pnpm generate`.
  import PhotoPile from '@registry/svelte/photo-pile.svelte'
  import { useLog } from '../../components/svelte/log'
  import { pilePhotos } from '../items'

  const log = useLog()

</script>

<PhotoPile photos={pilePhotos} label={'Iceland, winter'} onpick={(e) => log(`Picked up ${e.id}`)} />
