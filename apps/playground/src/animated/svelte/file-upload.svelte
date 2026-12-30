<script lang="ts">
  // Generated from the spec demo: edit registry spec, then run `pnpm generate`.
  import FileUpload from '@registry/svelte/file-upload.svelte'
  import { useLog } from '../../components/svelte/log'
  import { pretendSend } from '../items'

  const log = useLog()

</script>

<FileUpload accept={'image/*,.pdf'} maxMb={5} send={pretendSend} onupload={(e) => log(`Uploaded ${e.name}`)} />
