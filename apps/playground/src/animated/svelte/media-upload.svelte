<script lang="ts">
  // Generated from the spec demo: edit registry spec, then run `pnpm generate`.
  import MediaUpload from '@registry/svelte/media-upload.svelte'
  import { useLog } from '../../components/svelte/log'
  import { listingPhotos, pretendSend } from '../items'

  const log = useLog()

</script>

<MediaUpload files={listingPhotos} send={pretendSend} accept={'image/*,video/*,.pdf'} maxMb={20} shrinkTo={2400} editable={true} prompt={'Drop photos of the boat'} onuploaded={(e) => log(`${e.file.name} is up`)} />
