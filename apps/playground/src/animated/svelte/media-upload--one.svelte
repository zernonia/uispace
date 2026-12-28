<script lang="ts">
  // Generated from the spec demo: edit registry spec, then run `pnpm generate`.
  import MediaUpload from '@registry/svelte/media-upload.svelte'
  import { useLog } from '../../components/svelte/log'
  import { boatFiles, pretendSend, boatSources, boatImages, squareImages } from '../items'

  const log = useLog()
  let look = $state('cards')
</script>

<MediaUpload send={pretendSend} layout={'cards'} accept={'image/*'} images={squareImages} editable={true} prompt={'Drop a cover photo'} columns={1} maxFiles={1} hint={'It is cut to a square and made small'} onuploaded={(e) => log(`${e.file.name} is up`)} />
