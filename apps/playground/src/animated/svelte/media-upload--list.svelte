<script lang="ts">
  // Generated from the spec demo: edit registry spec, then run `pnpm generate`.
  import MediaUpload from '@registry/svelte/media-upload.svelte'
  import { useLog } from '../../components/svelte/log'
  import { boatFiles, pretendSend, boatSources, boatImages, paperFiles, shakySend } from '../items'

  const log = useLog()
  let look = $state('cards')
</script>

<MediaUpload files={paperFiles} send={shakySend} layout={'list'} maxMb={50} renameable={true} prompt={'Add the papers'} manual={true} hint={'Photos, scans or PDFs'} onuploaded={(e) => log(`${e.file.name} is up`)} />
