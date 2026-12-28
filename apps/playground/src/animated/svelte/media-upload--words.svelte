<script lang="ts">
  // Generated from the spec demo: edit registry spec, then run `pnpm generate`.
  import MediaUpload from '@registry/svelte/media-upload.svelte'
  import { useLog } from '../../components/svelte/log'
  import { boatFiles, pretendSend, boatSources, boatImages, wallPhotos, uploadInMalay, cameraOnly } from '../items'

  const log = useLog()
  let look = $state('cards')
</script>

<MediaUpload files={wallPhotos.slice(0, 3)} send={pretendSend} layout={'grid'} sources={cameraOnly} accept={'image/*'} maxMb={50} editable={true} words={uploadInMalay} locale={'ms-MY'} onuploaded={(e) => log(`${e.file.name} is up`)} />
