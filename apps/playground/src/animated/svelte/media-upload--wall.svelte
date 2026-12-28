<script lang="ts">
  // Generated from the spec demo: edit registry spec, then run `pnpm generate`.
  import MediaUpload from '@registry/svelte/media-upload.svelte'
  import { useLog } from '../../components/svelte/log'
  import { boatFiles, pretendSend, boatSources, boatImages, wallPhotos, cameraOnly, listingLimits } from '../items'

  const log = useLog()
  let look = $state('cards')
</script>

<MediaUpload files={wallPhotos} send={pretendSend} layout={'grid'} sources={cameraOnly} accept={'image/*'} editable={true} prompt={'Drop your photos'} mediaHeight={'auto'} columns={3} limits={listingLimits} hint={'At least 400 pixels a side'} onuploaded={(e) => log(`${e.file.name} is up`)} />
