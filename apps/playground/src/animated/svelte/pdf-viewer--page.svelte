<script lang="ts">
  // Generated from the spec demo: edit registry spec, then run `pnpm generate`.
  import PdfViewer from '@registry/svelte/pdf-viewer.svelte'
  import { useLog } from '../../components/svelte/log'
  import { ferryGuide } from '../items'

  const log = useLog()

</script>

<PdfViewer src={ferryGuide} name={'Ferry guide'} page={4} thumbnails={false} height={420} onpagechange={(e) => log(`Page ${e.page} of ${e.pages}`)} />
