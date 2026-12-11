<script lang="ts">
  // Generated from the spec demo: edit registry spec, then run `pnpm generate`.
  import GalleryCoverflow from '@registry/svelte/gallery-coverflow.svelte'
  import { useLog } from '../../components/svelte/log'
  import { galleryItems } from '../items'

  const log = useLog()

</script>

<GalleryCoverflow heading={'Field notes'} subheading={'A year of photographs, one place at a time.'} items={galleryItems} onchange={(e) => log(`Showing ${e.id}`)} />
