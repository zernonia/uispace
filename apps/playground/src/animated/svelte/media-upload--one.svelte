<script lang="ts">
  // Generated from the spec demo: edit registry spec, then run `pnpm generate`.
  import MediaUpload from '@registry/svelte/media-upload.svelte'
  import { useLog } from '../../components/svelte/log'
  import { listingPhotos, pretendSend } from '../items'

  const log = useLog()

</script>

<MediaUpload send={pretendSend} accept={'image/*'} maxMb={20} shrinkTo={2400} editable={true} prompt={'Drop a cover photo'} maxFiles={1} minSide={400} hint={'At least 400 pixels on the short side'} onuploaded={(e) => log(`${e.file.name} is up`)} />
