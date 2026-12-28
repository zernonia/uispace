<script lang="ts">
  // Generated from the spec demo: edit registry spec, then run `pnpm generate`.
  import MediaUpload from '@registry/svelte/media-upload.svelte'
  import { useLog } from '../../components/svelte/log'
  import { listingPhotos, pretendSend, paperFiles, shakySend } from '../items'

  const log = useLog()

</script>

<MediaUpload files={paperFiles} send={shakySend} maxMb={20} shrinkTo={2400} prompt={'Add the papers'} layout={'list'} manual={true} hint={'Photos, scans or PDFs'} onuploaded={(e) => log(`${e.file.name} is up`)} />
