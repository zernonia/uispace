<script lang="ts">
  // Generated from the spec demo: edit registry spec, then run `pnpm generate`.
  import PhotoSphere from '@registry/svelte/photo-sphere.svelte'
  import { useLog } from '../../components/svelte/log'
  import { worldPhotos, crewSphere } from '../items'

  const log = useLog()

</script>

<PhotoSphere items={crewSphere} label={'The crew'} spin={-9} onselect={(e) => log(e.item.label)} />
