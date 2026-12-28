<script lang="ts">
  // Generated from the spec demo: edit registry spec, then run `pnpm generate`.
  import MediaUpload from '@registry/svelte/media-upload.svelte'
  import { useLog } from '../../components/svelte/log'
  import { boatFiles, pretendSend, boatSources, boatImages } from '../items'

  const log = useLog()
  let look = $state('cards')
</script>

<div data-slot="stack">
  <MediaUpload files={boatFiles} send={pretendSend} layout={look} sources={boatSources} accept={'image/*,video/*,audio/*,.pdf,.txt'} maxMb={50} images={boatImages} parallax={14} editable={true} renameable={true} prompt={'Drop photos, films or sound'} onuploaded={(e) => log(`${e.file.name} is up`)} />
  <div data-slot="controls"><button type="button" onclick={() => (look = 'cards')}>Cards</button><button type="button" onclick={() => (look = 'grid')}>Grid</button><button type="button" onclick={() => (look = 'list')}>List</button></div>
</div>
