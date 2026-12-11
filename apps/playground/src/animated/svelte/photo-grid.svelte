<script lang="ts">
  // Generated from the spec demo: edit registry spec, then run `pnpm generate`.
  import PhotoGrid from '@registry/svelte/photo-grid.svelte'
  import { useLog } from '../../components/svelte/log'
  import { zoomImage, photos } from '../items'

  const log = useLog()

</script>

<PhotoGrid heading={'Seven days in Morocco'} subheading={'A photo story.'} cover={zoomImage} coverAlt={'A spice stall in the souk'} photos={photos} story={'Marrakesh, early morning: the souk before the crowds. Hover the photo to look closer.'} onopen={(e) => log(`Opened ${e.id}`)} />
