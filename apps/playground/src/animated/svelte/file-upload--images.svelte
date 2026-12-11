<script lang="ts">
  // Generated from the spec demo: edit registry spec, then run `pnpm generate`.
  import FileUpload from '@registry/svelte/file-upload.svelte'
  import { useLog } from '../../components/svelte/log'

  const log = useLog()

</script>

<FileUpload accept={'image/*'} maxMb={2} hint={'PNG or JPG, up to 2 MB'} onupload={(e) => log(`Uploaded ${e.name}`)} />
